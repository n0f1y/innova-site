import { NextResponse } from "next/server";
import { evaluateDiagnostic } from "@/app/diagnostics/questionnaire";
import { partnershipRoles } from "@/data/partnership";
import { sendApplication, telegramConfigured } from "@/lib/telegram";

export const dynamic = "force-dynamic";

// Простое ограничение частоты: не более 5 заявок за 10 минут с одного адреса (в памяти одного экземпляра)
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  // Приём заявок включается в настройках хостинга.
  if (!telegramConfigured()) return NextResponse.json({ status: "disabled" }, { status: 503 });

  // Только с нашего же сайта
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !host || !URL.canParse(origin) || new URL(origin).host !== host) {
    return NextResponse.json({ status: "forbidden" }, { status: 403 });
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (limited(ip)) return NextResponse.json({ status: "rate_limited" }, { status: 429 });

  if (Number(req.headers.get("content-length") ?? 0) > 10_000) return NextResponse.json({ status: "invalid" }, { status: 413 });

  let body: Record<string, unknown>;
  try {
    const json: unknown = await req.json();
    if (!json || typeof json !== "object" || Array.isArray(json)) {
      return NextResponse.json({ status: "invalid" }, { status: 400 });
    }
    body = json as Record<string, unknown>;
  } catch {
    return NextResponse.json({ status: "invalid" }, { status: 400 });
  }

  const kind = body.kind;
  if (kind !== undefined && kind !== "diagnostics" && kind !== "partnership") {
    return NextResponse.json({ status: "invalid" }, { status: 400 });
  }
  // Сохраняем поведение ловушки для всех форм.
  if (clean(body.website, 100)) return NextResponse.json({ status: "ok" });

  const a = {
    name: clean(body.name, 100),
    phone: clean(body.phone, 30),
    email: clean(body.email, 120),
    message: clean(body.message, 1500),
  };
  const valid =
    a.name.length >= 2 && /^[+\d][\d\s()\-]{6,}$/.test(a.phone) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email) && body.consent === true;
  if (!valid) return NextResponse.json({ status: "invalid" }, { status: 400 });

  if (kind === "diagnostics") {
    const result = evaluateDiagnostic(body.routing, body.diagnosis);
    if (!result) return NextResponse.json({ status: "invalid" }, { status: 400 });

    const { routes, readiness } = result;
    const label = { ready: "Зелёная", revise: "Жёлтая", stop: "Красная" }[readiness.status];
    const message = [
      `Самодиагностика — ${label} зона.`,
      readiness.status === "stop" ? "Связь с менеджером не требуется." : "Менеджеру: связаться с кандидатом.",
      `Маршруты: ${routes.programs.map((program) => program.name).join("; ")}.`,
      readiness.risks.length ? `Риски: ${readiness.risks.map((risk) => risk.title).join("; ")}.` : "",
    ].filter(Boolean).join(" ");
    const ok = await sendApplication({ ...a, message });
    return ok ? NextResponse.json({ status: "ok", result }) : NextResponse.json({ status: "error" }, { status: 502 });
  }

  if (kind === "partnership") {
    const role = partnershipRoles.find(({ value }) => value === body.role);
    if (!role) return NextResponse.json({ status: "invalid" }, { status: 400 });

    const summary = `Запись на встречу с менеджером — ${role.label}.`;
    a.message = a.message
      ? `${summary}\nТема встречи: ${a.message}`.slice(0, 1500)
      : summary;
  }

  const ok = await sendApplication(a);
  return ok ? NextResponse.json({ status: "ok" }) : NextResponse.json({ status: "error" }, { status: 502 });
}
