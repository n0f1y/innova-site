import Image from "next/image";
import Link from "next/link";
import { investing, investorSupport } from "@/data/content";
import { Heading } from "./Heading";

export function Investments() {
  return (
    <section id="investments" aria-labelledby="investments-heading" className="relative z-10 scroll-mt-24 bg-lime text-ink">
      <div className="mx-auto max-w-[100rem] px-5 py-16 sm:px-10 sm:py-24">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-12">
          <div>
            <Heading id="investments-heading" className="max-w-3xl !text-[clamp(2.15rem,4.6vw,4.6rem)]">
              Помогаем крупному и среднему бизнесу расти устойчиво
            </Heading>
            <p className="mt-5 max-w-xl text-lg font-medium leading-snug sm:text-xl">
              {investorSupport.lead}
            </p>
            <Link
              href="/#apply"
              className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-7 font-bold text-paper transition-colors hover:bg-ink/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              Обсудить проект
            </Link>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-ink">
            <Image
              src="/services/03.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-12 sm:mt-16">
          <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Чем помогаем бизнесу</h3>
          <ul className="mt-4 grid gap-3 md:grid-cols-6 sm:gap-4">
            {investorSupport.areas.map((area, index) => (
              <li
                key={area.title}
                className={`rounded-2xl border border-ink/20 bg-paper p-5 sm:p-6 ${index < 3 ? "md:col-span-2" : "md:col-span-3"}`}
              >
                <h4 className="text-xl font-extrabold leading-tight tracking-tight">{area.title}</h4>
                <p className="mt-3 leading-relaxed text-ink/85">{area.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 rounded-3xl bg-ink p-5 text-paper sm:p-8">
          <h3 className="text-2xl font-extrabold tracking-tight text-lime">Привлечение инвестиций</h3>
          <ul className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2 xl:grid-cols-4">
            {investing.map((item) => (
              <li key={item.title} className="border-t border-paper/25 pt-4">
                <h4 className="font-bold leading-tight">{item.title}</h4>
                <p className="mt-1 leading-snug text-paper/75">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
