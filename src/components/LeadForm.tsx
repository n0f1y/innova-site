"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";

const leadField =
  "mt-2 block min-h-12 w-full rounded-xl border border-paper/30 bg-transparent px-4 py-2 text-base text-paper focus:border-lime focus:outline-none";

export function LeadForm({
  action,
  onSubmit,
  onSuccess,
  onBack,
}: {
  action: string;
  onSubmit: (data: FormData) => Promise<Response>;
  onSuccess: (response: Response) => Promise<void> | void;
  onBack?: () => void;
}) {
  const sending = useRef(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const data = new FormData(event.currentTarget);
    sending.current = true;
    setPending(true);
    setError("");
    try {
      const response = await onSubmit(data);
      if (response.ok) {
        await onSuccess(response);
      } else {
        setError(response.status === 503
          ? "Приём заявок временно недоступен. Свяжитесь с нами по контактам внизу страницы."
          : response.status === 400
            ? "Проверьте контакты и остальные поля формы."
            : "Не удалось отправить заявку. Попробуйте ещё раз позже.");
      }
    } catch {
      setError("Не удалось отправить заявку. Попробуйте ещё раз позже.");
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-5 space-y-4">
      <fieldset disabled={pending} className="space-y-4">
        <legend className="sr-only">Данные заявки</legend>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
        <label className="block font-medium">Имя
          <input required name="name" minLength={2} maxLength={100} autoComplete="name" className={leadField} />
        </label>
        <label className="block font-medium">Телефон
          <input required type="tel" name="phone" minLength={7} maxLength={30} autoComplete="tel" className={leadField} />
        </label>
        <label className="block font-medium">Почта
          <input required type="email" name="email" maxLength={120} autoComplete="email" className={leadField} />
        </label>
        <label className="flex items-start gap-3 text-sm text-paper/80">
          <input required type="checkbox" name="consent" className="mt-1 size-5 shrink-0 accent-lime" />
          <span>
            Я даю <Link href="/consent" target="_blank" className="underline">согласие на обработку персональных данных</Link> и принимаю{" "}
            <Link href="/privacy" target="_blank" className="underline">политику конфиденциальности</Link>.
          </span>
        </label>
      </fieldset>
      {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
      <div className="flex flex-wrap gap-3">
        {onBack && <button type="button" disabled={pending} onClick={onBack} className="min-h-11 rounded-full border border-paper/40 px-5 font-bold disabled:opacity-50">Назад</button>}
        <button type="submit" disabled={pending} className="min-h-11 rounded-full bg-lime px-5 font-bold text-ink disabled:opacity-60">
          {pending ? "Отправляем…" : action}
        </button>
      </div>
    </form>
  );
}

export function submitLead(data: FormData, details: Record<string, unknown>) {
  return fetch("/api/apply", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...details,
      name: data.get("name"),
      phone: data.get("phone"),
      email: data.get("email"),
      website: data.get("website"),
      consent: data.get("consent") === "on",
    }),
  });
}
