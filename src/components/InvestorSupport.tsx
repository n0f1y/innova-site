import Image from "next/image";
import Link from "next/link";
import { investorSupport } from "@/data/content";
import { Heading } from "./Heading";

export function InvestorSupport() {
  return (
    <section
      id="investors"
      aria-labelledby="investor-support-heading"
      className="relative z-10 scroll-mt-24 bg-paper px-5 py-16 text-ink sm:px-10 sm:py-24"
    >
      <div className="mx-auto max-w-[100rem]">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-wide text-muted">Инвесторам и компаниям</p>
            <Heading id="investor-support-heading" className="max-w-3xl !text-[clamp(2rem,4.2vw,4.35rem)]">
              Помогаем крупному и среднему бизнесу расти устойчиво
            </Heading>
            <p className="mt-5 max-w-xl text-lg font-medium leading-snug sm:text-xl">{investorSupport.lead}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link
                href="/#apply"
                className="inline-flex min-h-12 items-center rounded-full bg-lime px-6 font-bold hover:bg-lime/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                Обсудить проект
              </Link>
              <Link href="#investments" className="inline-flex min-h-12 items-center font-bold underline underline-offset-4">
                Услуги по привлечению инвестиций
              </Link>
            </div>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-ink">
            <Image src="/services/03.webp" alt="" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
          </div>
        </div>

        <ul aria-label="Направления поддержки бизнеса" className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-12 md:grid-cols-6">
          {investorSupport.areas.map((area, index) => (
            <li key={area.title} className={`bg-white p-5 sm:p-6 ${index < 3 ? "md:col-span-2" : "md:col-span-3"}`}>
              <h3 className="text-xl font-extrabold leading-tight tracking-tight">{area.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/85">{area.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
