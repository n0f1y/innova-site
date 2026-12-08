"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { diagnosticQuestions, getReadiness, getRoutes, routingQuestions } from "./questionnaire";

const routingCount = routingQuestions.length;
const totalQuestions = routingCount + diagnosticQuestions.length;
const finalStep = totalQuestions + 1;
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
  const [selectedRoute, setSelectedRoute] = useState(0);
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
  const diagnosticIndex = step - routingCount - 1;
  const diagnostic = diagnosticQuestions[diagnosticIndex];
  const routes = step >= routingCount ? getRoutes(routing) : null;
  const readiness = step === finalStep ? getReadiness(diagnosis) : null;
  const route = routes?.programs[selectedRoute];
  const title = routingQuestion?.title ?? diagnostic?.title ??
    (readiness ? results[readiness.status].title : "Подходящие маршруты");

  return (
    <section className="mt-8 rounded-3xl border border-paper/20 p-5 sm:p-8">
      <p className="text-sm font-bold text-lime">
        {routingQuestion ? `Маршрутизатор · ${step + 1} из ${routingCount}` :
          diagnostic ? `Диагностика · ${diagnosticIndex + 1} из ${diagnosticQuestions.length}` :
          readiness ? "Результат диагностики" : "Результат маршрутизации"}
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
                  setSelectedRoute(0);
                  setDiagnosis([]);
                }}
                className="mt-1 size-4 shrink-0 accent-lime"
              />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
      )}

      {step === routingCount && routes && (
        <>
          <p className="mt-4 text-paper/80">Выберите маршрут для диагностики. Проверьте условия конкурса перед ответами.</p>
          <fieldset className="mt-5 grid gap-2">
            <legend className="sr-only">Маршрут для диагностики</legend>
            {routes.programs.map((program, index) => (
              <div key={program.name} className="rounded-xl border border-paper/25">
                <label className="flex cursor-pointer items-start gap-3 p-3">
                  <input
                    type="radio"
                    name="route"
                    checked={selectedRoute === index}
                    onChange={() => {
                      setSelectedRoute(index);
                      setDiagnosis([]);
                    }}
                    className="mt-1 size-4 shrink-0 accent-lime"
                  />
                  <span>
                    <span className="block text-xs font-bold text-lime">{index === 0 ? "Основной маршрут" : "Альтернативный маршрут"}</span>
                    <span className="mt-1 block font-bold">{program.name}</span>
                    <span className="mt-1 block text-sm text-paper/80">{program.description}</span>
                  </span>
                </label>
                {program.href && <a href={program.href} target="_blank" rel="noreferrer" className="mb-3 ml-10 inline-block text-sm text-lime underline">Официальный сайт</a>}
              </div>
            ))}
          </fieldset>
          {routes.notes.length > 0 && (
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-paper/80">
              {routes.notes.map((note) => <li key={note}>{note}</li>)}
            </ul>
          )}
        </>
      )}

      {diagnostic && (
        <>
          <p className="mt-3 text-sm text-paper/75">
            {route?.name} · {diagnostic.formal ? "Формальные условия" : "Содержательная готовность"}
          </p>
          <fieldset className="mt-5" aria-labelledby="questionnaire-heading">
            <p className="leading-relaxed">{diagnostic.question}</p>
            <p className="mt-2 text-sm text-paper/75">Если условие не применяется к выбранной программе, выберите «Да».</p>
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

      {readiness && (
        <>
          <p className="mt-3 font-bold">{route?.name}</p>
          <p className="mt-3 leading-relaxed text-paper/80">{results[readiness.status].text}</p>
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

      <div className="mt-6 flex flex-wrap gap-3">
        {step > 0 && <button type="button" className={secondary} onClick={() => goTo(step - 1)}>Назад</button>}
        {readiness ? (
          <>
            <Link href="/#apply" className={primary}>Оставить заявку на консультацию</Link>
            <button type="button" className={secondary} onClick={() => {
              setRouting([]);
              setDiagnosis([]);
              setSelectedRoute(0);
              goTo(0);
            }}>Пройти заново</button>
          </>
        ) : (
          <button
            type="button"
            className={`${primary} disabled:cursor-not-allowed disabled:opacity-50`}
            disabled={(Boolean(routingQuestion) && routing[step] === undefined) || (Boolean(diagnostic) && diagnosis[diagnosticIndex] === undefined)}
            onClick={() => goTo(step + 1)}
          >
            {step === routingCount ? "Начать диагностику" : step === totalQuestions ? "Показать результат" : "Далее"}
          </button>
        )}
      </div>
    </section>
  );
}
