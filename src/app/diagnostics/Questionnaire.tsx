"use client";

import { useEffect, useRef, useState } from "react";
import { LeadForm, submitLead } from "@/components/LeadForm";
import { diagnosticQuestions, routingQuestions, type DiagnosticResult } from "./questionnaire";

const routingCount = routingQuestions.length;
const totalQuestions = routingCount + diagnosticQuestions.length;
const contactStep = totalQuestions;
const finalStep = contactStep + 1;
const button = "inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime";
const primary = `${button} bg-lime text-ink hover:bg-lime/90`;
const secondary = `${button} border border-paper/40 hover:border-lime`;
const option = "flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border border-paper/25 p-3 hover:border-paper/60 has-[:checked]:border-lime has-[:checked]:bg-lime/10";

const results = {
  ready: {
    title: "Готов к подготовке",
    color: "text-lime",
    text: "Основная логика проекта сформирована. По вашим ответам можно переходить к подготовке заявки и сбору документов.",
  },
  revise: {
    title: "Требуется доработка",
    color: "text-amber-300",
    text: "Маршрут возможен. Усильте отмеченные критерии и уточните условия программы до подачи заявки.",
  },
  stop: {
    title: "Есть стоп-фактор",
    color: "text-red-300",
    text: "По вашим ответам есть существенное препятствие. Сверьте его с условиями конкурса, устраните риск или рассмотрите другой маршрут.",
  },
};

export function Questionnaire() {
  const [step, setStep] = useState(0);
  const [routing, setRouting] = useState<number[]>([]);
  const [diagnosis, setDiagnosis] = useState<boolean[]>([]);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "nearest" });
    }
  }, [step]);

  function goTo(next: number) {
    started.current = true;
    setStep(next);
  }

  const routingQuestion = routingQuestions[step];
  const diagnosticIndex = step - routingCount;
  const diagnostic = diagnosticQuestions[diagnosticIndex];
  const readiness = step === finalStep ? result?.readiness : null;
  const title = routingQuestion?.title ?? diagnostic?.title ??
    (readiness ? results[readiness.status].title : "Оставьте контакты, чтобы увидеть результат");

  return (
    <section className="mt-8 rounded-3xl border border-paper/20 p-5 sm:p-8">
      <p className="text-sm font-bold text-lime">
        {routingQuestion ? `Маршрутизатор · ${step + 1} из ${routingCount}` :
          diagnostic ? `Диагностика · ${diagnosticIndex + 1} из ${diagnosticQuestions.length}` :
          readiness ? "Результат диагностики" : "Контакты"}
      </p>
      <h2
        ref={heading}
        tabIndex={-1}
        id="questionnaire-heading"
        className={`mt-3 scroll-mt-32 text-2xl font-bold outline-none ${readiness ? results[readiness.status].color : ""}`}
      >
        {title}
      </h2>

      {routingQuestion && (
        <fieldset className="mt-5 grid gap-2" aria-labelledby="questionnaire-heading">
          {routingQuestion.options.map((label, index) => (
            <label key={label} className={option}>
              <input
                type="radio"
                name={`routing-${step}`}
                checked={routing[step] === index}
                onChange={() => {
                  const answers = [...routing];
                  answers[step] = index;
                  setRouting(answers);
                  setDiagnosis([]);
                }}
                className="mt-1 size-4 shrink-0 accent-lime"
              />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
      )}

      {step === contactStep && (
        <>
          <p className="mt-4 text-paper/80">
            Если проект в зелёной или жёлтой зоне, менеджер свяжется с вами для более подробного подбора программы.
          </p>
          <LeadForm
            action="Получить результат"
            onBack={() => goTo(contactStep - 1)}
            onSubmit={(data) => submitLead(data, { kind: "diagnostics", routing, diagnosis })}
            onSuccess={async (response) => {
              const { result }: { result?: DiagnosticResult } = await response.json();
              if (!result) throw new Error("Missing diagnostic result");
              setResult(result);
              goTo(finalStep);
            }}
          />
        </>
      )}

      {diagnostic && (
        <>
          <p className="mt-3 text-sm text-paper/75">
            {diagnostic.formal ? "Формальные условия" : "Содержательная готовность"}
          </p>
          <fieldset className="mt-5" aria-labelledby="questionnaire-heading">
            <p className="leading-relaxed">{diagnostic.question}</p>
            <p className="mt-2 text-sm text-paper/75">Отвечайте с учётом программы, которую рассматриваете. Если условие к вашему проекту не применяется, выберите «Да».</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {[true, false].map((value) => (
                <label key={String(value)} className={option}>
                  <input
                    type="radio"
                    name={`diagnostic-${diagnosticIndex}`}
                    checked={diagnosis[diagnosticIndex] === value}
                    onChange={() => {
                      const answers = [...diagnosis];
                      answers[diagnosticIndex] = value;
                      setDiagnosis(answers);
                    }}
                    className="mt-1 size-4 shrink-0 accent-lime"
                  />
                  <span>{value ? "Да" : "Нет"}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </>
      )}

      {readiness && result && (
        <>
          <p className="mt-3 leading-relaxed text-paper/80">{results[readiness.status].text}</p>
          {readiness.status !== "stop" && <p className="mt-3 font-bold">Менеджер свяжется с вами для подбора программы.</p>}
          <h3 className="mt-6 font-bold">Меры поддержки, которые стоит рассмотреть</h3>
          <ul className="mt-3 space-y-2">
            {result.routes.programs.map((program, index) => (
              <li key={program.name} className="rounded-xl border border-paper/20 p-3">
                <p className="text-sm text-lime">{index === 0 ? "Основной маршрут" : "Альтернативный маршрут"}</p>
                <p className="mt-1 font-bold">{program.name}</p>
                <p className="mt-1 text-sm text-paper/80">{program.description}</p>
                {program.href && <a href={program.href} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-lime underline">Официальный сайт</a>}
              </li>
            ))}
          </ul>
          {result.routes.notes.length > 0 && (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-paper/80">
              {result.routes.notes.map((note) => <li key={note}>{note}</li>)}
            </ul>
          )}
          {readiness.risks.length > 0 && (
            <>
              <h3 className="mt-6 font-bold">Что проверить перед подачей</h3>
              <ul className="mt-3 space-y-2">
                {readiness.risks.map((risk) => (
                  <li key={risk.title} className="rounded-xl border border-paper/20 p-3">
                    <span className="font-bold">{risk.title}</span>
                    {risk.critical && <span className="ml-2 text-sm font-bold text-red-300">Стоп-фактор</span>}
                    <p className="mt-1 text-sm text-paper/80">{risk.question}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}

      {(routingQuestion || diagnostic || readiness) && (
        <div className="mt-6 flex flex-wrap gap-3">
          {step > 0 && !readiness && <button type="button" className={secondary} onClick={() => goTo(step - 1)}>Назад</button>}
          {readiness ? (
            <button type="button" className={secondary} onClick={() => {
              setRouting([]);
              setDiagnosis([]);
              setResult(null);
              goTo(0);
            }}>Пройти заново</button>
          ) : (
            <button
              type="button"
              className={`${primary} disabled:cursor-not-allowed disabled:opacity-50`}
              disabled={routingQuestion ? routing[step] === undefined : diagnosis[diagnosticIndex] === undefined}
              onClick={() => goTo(step + 1)}
            >
              {step === contactStep - 1 ? "Перейти к контактам" : "Далее"}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
