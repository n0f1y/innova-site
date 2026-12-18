import type { Metadata } from "next";
import { ApplyForm } from "@/components/ApplyForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { InvestorSupport } from "@/components/InvestorSupport";
import { investorSupport } from "@/data/content";
import { SITE_BRAND_NAME } from "@/data/site";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: `Для инвесторов — ${SITE_BRAND_NAME}`,
  description: investorSupport.lead,
  alternates: { canonical: "/investors" },
};

export const revalidate = 60;

export default async function InvestorsPage() {
  const { siteName, footer } = await getContent();
  return (
    <>
      <Header siteName={siteName} footer={footer} />
      <main className="min-h-svh bg-ink">
        <InvestorSupport />
        <ApplyForm variant="partnership" />
      </main>
      <Footer siteName={siteName} footer={footer} />
    </>
  );
}
