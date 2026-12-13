import { investorSupport } from "@/data/content";

export function InvestorSupport() {
  return (
    <section
      id="investors"
      aria-labelledby="investor-support-heading"
      className="px-5 pb-12 pt-28 text-paper sm:px-10 sm:pb-16 sm:pt-32"
    >
      <div className="mx-auto grid max-w-[100rem] items-start gap-7 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10 xl:gap-14">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wide text-lime">Инвесторам и компаниям</p>
          <h1 id="investor-support-heading" className="max-w-3xl text-[clamp(2rem,4.2vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight [text-wrap:balance]">
            {investorSupport.title}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-paper/90 sm:mt-5 sm:text-lg">
            {investorSupport.lead}
          </p>
        </div>

        <ul aria-label="Направления поддержки бизнеса" className="list-disc overflow-hidden rounded-2xl bg-paper py-1 text-ink">
          {investorSupport.areas.map((area) => (
            <li key={area} className="ml-8 border-b border-line py-3 pl-1 pr-4 leading-snug last:border-0 sm:ml-9 sm:py-4 sm:pr-5">
              {area}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
