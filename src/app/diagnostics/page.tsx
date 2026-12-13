import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SITE_BRAND_NAME } from "@/data/site";
import { getContent } from "@/lib/content";
import { Questionnaire } from "./Questionnaire";

export const metadata: Metadata = {
  title: `Самодиагностика стартапов и МСП — ${SITE_BRAND_NAME}`,
  description: `Опросник ${SITE_BRAND_NAME}: подберите меры поддержки и оцените готовность проекта к подаче заявки.`,
  alternates: { canonical: "https://innovadar.ru/diagnostics" },
};

export const revalidate = 60;

export default async function DiagnosticsPage() {
  const { siteName, footer } = await getContent();
  return (
    <>
      <Header siteName={siteName} footer={footer} />
      <main className="min-h-screen bg-ink px-5 pb-20 pt-32 text-paper sm:px-10">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Самодиагностика стартапов и МСП
          </h1>
          <p className="mt-4 leading-relaxed text-paper/80">
            Подберите меры поддержки, затем оцените готовность проекта к подаче заявки.
          </p>
          <p className="mt-6 border-l-2 border-lime pl-4 text-sm leading-relaxed text-paper/80">
            Результат опроса носит предварительный характер и не гарантирует получение поддержки.
            Условия, суммы и сроки всегда необходимо сверять с действующей редакцией конкретного конкурса.
          </p>
          <Questionnaire />
        </div>
      </main>
      <Footer siteName={siteName} footer={footer} />
    </>
  );
}
