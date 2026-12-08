"use client";

import Link from "next/link";
import { useState } from "react";
import { bookingOptions, hourlyPrice, memberships } from "@/data/booking";
import { Heading } from "./Heading";

type Membership = keyof typeof memberships;
type Resource = (typeof bookingOptions)[number];

const groups = [
  { id: "coworking", title: "Коворкинг" },
  { id: "rooms", title: "Помещения для мероприятий" },
] as const;

function conditions(resource: Resource, membership: Membership) {
  if (membership === "full") {
    return resource.group === "coworking" ? "В тариф включено 10 часов в месяц" : "В тариф включено 2 часа в месяц";
  }
  if (membership === "light") {
    return resource.group === "coworking" ? hourlyPrice(550) : `Базовая цена · ${hourlyPrice(resource.price)}`;
  }
  return hourlyPrice(resource.price);
}

export function Booking() {
  const [membership, setMembership] = useState<Membership>("none");
  return (
    <section id="booking" className="relative z-10 scroll-mt-24 border-t border-paper/15 bg-ink px-5 py-20 text-paper sm:px-10">
      <div className="mx-auto max-w-[100rem]">
        <Heading>Коворкинг и аренда помещений</Heading>
        <p className="mt-4 text-paper/80">
          Оплата на месте. Свободное время можно уточнить{" "}
          <Link href="#contacts" className="font-bold text-lime underline underline-offset-4">по контактам</Link>.
        </p>

        <fieldset className="mt-6">
          <legend className="font-bold">Ваш статус</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {(Object.keys(memberships) as Membership[]).map((id) => (
              <label key={id} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-paper/30 px-4 has-[:checked]:border-lime has-[:checked]:bg-lime/10">
                <input type="radio" name="membership-filter" className="accent-lime" checked={membership === id} onChange={() => setMembership(id)} />
                {memberships[id]}
              </label>
            ))}
          </div>
        </fieldset>

        {groups.map((group) => (
          <section key={group.id} className="mt-8">
            <h3 className="text-xl font-bold">{group.title}</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {bookingOptions.filter((resource) => resource.group === group.id).map((resource) => (
                <article key={resource.id} className="flex flex-col items-start rounded-2xl border border-paper/20 p-5">
                  <h4 className="text-lg font-bold">{resource.title}</h4>
                  <p className="mt-1 text-sm text-paper/75">{resource.details}</p>
                  <p className="mt-4 font-bold text-lime">{conditions(resource, membership)}</p>
                </article>
              ))}
            </div>
          </section>
        ))}

        <div className="mt-8 max-w-3xl rounded-xl border border-paper/20 p-5">
          <h3 className="font-bold">Консультации и сопровождение бизнеса</h3>
          <p className="mt-2 text-sm leading-relaxed text-paper/80">
            {membership === "full"
              ? "В тариф включено 3 часа консультаций в месяц суммарно по любым из 8 услуг. Каждый дополнительный час — 8 000 ₽."
              : membership === "none"
                ? "Консультация — 10 000 ₽/час. Услуги сопровождения бизнеса доступны без скидок."
                : "Стоимость консультаций и сопровождения по тарифу «Лайт» уточнит менеджер."}
          </p>
          {membership === "full" && <p className="mt-2 text-sm text-paper/75">Если включённые часы уже использованы, стоимость подтвердит менеджер.</p>}
        </div>

      </div>
    </section>
  );
}
