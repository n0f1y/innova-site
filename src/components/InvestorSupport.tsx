import Link from "next/link";
import { investorSupport } from "@/data/content";
import { PARTNERSHIP_FORM_ID } from "@/data/partnership";
import { LOCAL_PHONE, TOLL_FREE_PHONE } from "@/data/site";

export function InvestorSupport() {
  return (
    <section
      id="investors"
      aria-labelledby="investor-support-heading"
      className="px-5 pb-12 pt-28 text-paper sm:px-10 sm:pb-16 sm:pt-32"
    >
      <div className="mx-auto grid max-w-[100rem] items-start gap-x-7 gap-y-7 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-x-10 xl:gap-x-14">
        <Link
          href="/#top"
          className="inline-flex min-h-11 w-fit items-center gap-2 rounded-sm text-sm font-bold text-lime underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime lg:col-span-2"
        >
          <span aria-hidden="true">←</span> На главную
        </Link>
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wide text-lime">Инвесторам и компаниям</p>
          <h1 id="investor-support-heading" className="max-w-3xl text-[clamp(2rem,4.2vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight [text-wrap:balance]">
            {investorSupport.title}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-paper/90 sm:mt-5 sm:text-lg">
            {investorSupport.lead}
          </p>
          <div className="mt-7 max-w-xl border-t border-paper/20 pt-6 sm:mt-8">
            <p className="text-base leading-relaxed text-paper/90 sm:text-lg">
              Для выгодных условий и предложений свяжитесь с Вашим персональным менеджером в ИННОВАДАРе по телефону{" "}
              <a
                href={TOLL_FREE_PHONE.href}
                className="mt-2 block w-fit whitespace-nowrap text-[clamp(1.75rem,4.5vw,3rem)] font-extrabold leading-tight tracking-tight text-lime hover:underline underline-offset-4"
              >
                {TOLL_FREE_PHONE.value}
              </a>
              <span className="mt-1 block text-sm text-paper/75">{TOLL_FREE_PHONE.note}</span>
            </p>
            <a
              href={LOCAL_PHONE.href}
              className="mt-3 block w-fit whitespace-nowrap text-lg font-bold underline decoration-lime underline-offset-4 hover:text-lime sm:text-xl"
            >
              {LOCAL_PHONE.value}
            </a>
            <a
              href={`#${PARTNERSHIP_FORM_ID}`}
              className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-lime px-6 py-3 text-center font-bold leading-tight text-ink transition-colors hover:bg-paper"
            >
              Перейти к форме записи
            </a>
            <p className="mt-2 text-sm leading-snug text-paper/75">Для инвесторов, меценатов и корпораций</p>
          </div>
        </div>

        <ul aria-label="Направления поддержки бизнеса" className="ml-5 list-disc text-paper/90 marker:text-lime sm:ml-6">
          {investorSupport.areas.map((area) => (
            <li key={area} className="border-b border-paper/20 py-3 pl-1 leading-relaxed last:border-0 sm:py-4">
              {area}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
