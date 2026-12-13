"use client";

import { useState } from "react";
import { bookingOptions, hourlyPrice, memberships } from "@/data/booking";
import { CONTACT_EMAIL } from "@/data/site";
import { Heading } from "./Heading";

type Membership = keyof typeof memberships;
type Resource = (typeof bookingOptions)[number];

const groups = [
  { id: "coworking", title: "Рабочие места" },
  { id: "rooms", title: "Залы для встреч и мероприятий" },
] as const;

const consultation = {
  none: { rate: hourlyPrice(10000), details: "Консультации и сопровождение бизнеса доступны по полной стоимости." },
  light: { rate: "По запросу", details: "Условия консультаций и сопровождения по тарифу «Лайт» уточнит менеджер." },
  full: { rate: "3 часа в месяц", details: "Общий лимит на любые из восьми услуг. Каждый дополнительный час — 8\u00a0000\u00a0₽." },
};

function rate(resource: Resource, membership: Membership) {
  if (membership === "full") {
    return resource.group === "coworking"
      ? { amount: "Включено в тариф", details: "В рамках общих 10 часов коворкинга в месяц" }
      : { amount: "2 часа в месяц", details: "Включено в тариф для этого помещения" };
  }
  if (membership === "light") {
    return resource.group === "coworking"
      ? { amount: hourlyPrice(550), details: "Тариф «Лайт»" }
      : { amount: hourlyPrice(resource.price), details: "Базовая цена. Условия для «Лайта» уточнит менеджер." };
  }
  return { amount: hourlyPrice(resource.price), details: "Оплата на месте" };
}

function availabilityEmail(resource: Resource, membership: Membership) {
  const subject = encodeURIComponent(`Запрос на бронирование — ${resource.title}`);
  const body = encodeURIComponent(`Пространство: ${resource.title}\nСтатус: ${memberships[membership]}\nЖелаемые дата, время и длительность:\n`);
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

export function Booking() {
  const [membership, setMembership] = useState<Membership>("none");
  const currentConsultation = consultation[membership];

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="relative z-10 scroll-mt-24 border-y border-paper/15 bg-ink px-5 py-16 text-paper sm:px-10 sm:py-24"
    >
      <div className="mx-auto max-w-[100rem]">
        <Heading id="booking-heading">Коворкинг и аренда помещений</Heading>
        <p className="mt-4 max-w-xl text-lg leading-snug text-paper/80">
          Рабочие места по часам, переговорная и конференц-зал в Смоленске.
        </p>

        <div className="mt-8 grid items-start gap-8 lg:mt-12 lg:grid-cols-[minmax(15rem,0.7fr)_minmax(0,2fr)] lg:gap-10">
          <div className="rounded-3xl border border-paper/20 p-5 sm:p-6">
            <fieldset>
              <legend className="text-lg font-bold">Ваш статус</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
                {(Object.keys(memberships) as Membership[]).map((id) => (
                  <label key={id} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-paper/30 px-3 py-2 font-medium has-[:checked]:border-lime has-[:checked]:bg-lime has-[:checked]:text-ink">
                    <input type="radio" name="membership-filter" className="size-4 shrink-0 accent-ink" checked={membership === id} onChange={() => setMembership(id)} />
                    {memberships[id]}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-6 border-t border-paper/20 pt-5" aria-live="polite">
              <h3 className="font-bold">Консультации и сопровождение</h3>
              <p className="mt-2 text-2xl font-extrabold tracking-tight text-lime">{currentConsultation.rate}</p>
              <p className="mt-1 leading-snug text-paper/80">{currentConsultation.details}</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold text-lime">Оплата на месте</p>
            <p className="mt-1 leading-snug text-paper/80">Чтобы уточнить свободное время, напишите нам.</p>

            {groups.map((group) => (
              <div key={group.id} className="mt-7">
                <h3 className="text-2xl font-bold tracking-tight">{group.title}</h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {bookingOptions.filter((resource) => resource.group === group.id).map((resource) => {
                    const currentRate = rate(resource, membership);
                    return (
                      <article key={resource.id} className="flex min-w-0 flex-col rounded-2xl bg-paper p-5 text-ink sm:p-6">
                        <p className="text-sm font-medium text-muted">{resource.details}</p>
                        <h4 className="mt-1 text-xl font-bold leading-tight tracking-tight">{resource.title}</h4>
                        <div className="mt-5 flex-1 border-t border-ink/15 pt-4">
                          <p className="text-2xl font-extrabold leading-tight tracking-tight">{currentRate.amount}</p>
                          <p className="mt-1 text-sm leading-snug text-muted">{currentRate.details}</p>
                        </div>
                        <a
                          href={availabilityEmail(resource, membership)}
                          aria-label={`Уточнить наличие: ${resource.title}`}
                          className="mt-5 inline-flex min-h-11 w-fit items-center justify-center rounded-full border border-ink/30 px-4 py-2 text-sm font-bold transition-colors hover:border-ink hover:bg-ink hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                        >
                          Уточнить наличие
                        </a>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}

            {membership === "full" && (
              <p className="mt-4 text-sm text-paper/75">
                Остаток включённых часов и стоимость сверх лимита подтвердит менеджер.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
