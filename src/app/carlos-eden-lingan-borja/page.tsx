import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_NAME, SITE_URL } from "@/lib/content";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_NAME}`,
  description:
    "Official ownership, editorial governance, and entrepreneurial profile of Carlos Eden Lingan Borja (Charlie Lingan), founder and legal owner of OfficeCleaningCost.com.",
  alternates: { canonical: CANONICAL_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: CANONICAL_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_NAME}`,
    description:
      "Meet the founder and legal owner behind OfficeCleaningCost.com, our 150-city US commercial cleaning cost benchmarks, and janitorial quote comparison tools.",
    siteName: SITE_NAME,
  },
};

export default function OwnerProfilePage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${CANONICAL_URL}#profilepage`,
    url: CANONICAL_URL,
    name: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_NAME}`,
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      "@id": `${CANONICAL_URL}#person`,
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: `Founder, Legal Owner & Editorial Director of ${SITE_NAME}`,
      knowsAbout: [
        "US Commercial Office Cleaning Cost Modeling",
        "Janitorial Bid Auditing & Facility Benchmarking",
        "Commercial Cleaning Equipment & Supply Evaluation",
        "Digital Publishing & Brand Development",
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />
      <Header />
      <main className="pt-[68px]">
        {/* Layout Variant 3: Clean Architectural Sky Header + 4-Metric Ribbon + Two-Panel Feature + Dark Trajectory Showcase + Bottom Action Split */}
        <section className="border-b border-[var(--line)] bg-gradient-to-b from-occsky via-[#f7fbfe] to-white py-12 sm:py-16">
          <div className="wrap">
            <Breadcrumbs
              items={[
                {
                  name: "Carlos Eden Lingan Borja",
                  href: "/carlos-eden-lingan-borja/",
                },
              ]}
            />

            <div className="mt-6 max-w-4xl space-y-4">
              <span className="eyebrow">
                Official Publisher Profile &amp; E-E-A-T Disclosure
              </span>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-occink sm:text-5xl">
                CARLOS EDEN LINGAN BORJA{" "}
                <span className="text-occblue">(Charlie Lingan)</span>
              </h1>
              <p className="text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                Founder, legal owner, and editorial director of{" "}
                <strong className="text-occink">officecleaningcost.com</strong>,
                an independent US commercial facility resource for calculating
                office cleaning rates, auditing janitorial proposals, and
                comparing commercial supplies.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[var(--line)] bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-occbluedeep">
                  Legal Owner
                </p>
                <p className="mt-1 font-display text-sm font-extrabold text-occink">
                  CARLOS EDEN LINGAN BORJA
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-occbluedeep">
                  Known As
                </p>
                <p className="mt-1 font-display text-sm font-extrabold text-occink">
                  Charlie Lingan
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-occbluedeep">
                  Published Property
                </p>
                <p className="mt-1 font-display text-sm font-extrabold text-occink">
                  officecleaningcost.com
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-white p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-occbluedeep">
                  Official Contact
                </p>
                <p className="mt-1 font-display text-sm font-extrabold text-occbluedeep">
                  <a
                    href="mailto:info@charlielingan.com"
                    className="underline decoration-[#0284c7]/40 underline-offset-4 hover:text-occink"
                  >
                    info@charlielingan.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Band 1: Two-Panel Editorial Identity & Niche Purpose */}
        <section className="wrap py-12 sm:py-16">
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="card card-static p-7 sm:p-8 space-y-4">
              <span className="eyebrow">Identity &amp; Compliance</span>
              <h2 className="font-display text-2xl font-extrabold text-occink">
                Official Ownership &amp; E-E-A-T Governance for
                OfficeCleaningCost.com
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                To maintain clear accountability for business owners, facility
                managers, and search quality reviewers, we confirm that{" "}
                <strong>officecleaningcost.com</strong> is owned by{" "}
                <strong>
                  CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
                </strong>
                , who serves as the founder, legal owner, and editorial director
                overseeing all pricing calculators, city benchmarks, and supply
                guides published on this domain.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                Our disclosure policies, ownership attribution, and editorial
                independence follow <strong>Google AdSense</strong> publisher
                standards, the{" "}
                <strong>Amazon Associates Operating Agreement</strong>, and
                Google <strong>E-E-A-T</strong> (Experience, Expertise,
                Authoritativeness, and Trustworthiness) principles. Display
                advertising and affiliate links never dictate benchmark formulas
                or equipment recommendations.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Link
                  href="/editorial-policy/"
                  className="rounded-full border border-[var(--line)] bg-occsky px-3.5 py-1.5 text-xs font-bold text-occbluedeep hover:border-occblue"
                >
                  Editorial Policy
                </Link>
                <Link
                  href="/affiliate-disclosure/"
                  className="rounded-full border border-[var(--line)] bg-occsky px-3.5 py-1.5 text-xs font-bold text-occbluedeep hover:border-occblue"
                >
                  Affiliate Disclosure
                </Link>
                <Link
                  href="/privacy-policy/"
                  className="rounded-full border border-[var(--line)] bg-occsky px-3.5 py-1.5 text-xs font-bold text-occbluedeep hover:border-occblue"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-of-use/"
                  className="rounded-full border border-[var(--line)] bg-occsky px-3.5 py-1.5 text-xs font-bold text-occbluedeep hover:border-occblue"
                >
                  Terms of Use
                </Link>
              </div>
            </article>

            <article className="card card-static p-7 sm:p-8 space-y-4">
              <span className="eyebrow">Commercial Facility Mission</span>
              <h2 className="font-display text-2xl font-extrabold text-occink">
                Why OfficeCleaningCost.com Exists for US Commercial Cleaning
                Budgets
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                Commercial janitorial proposals vary wildly from one contractor
                to the next—often hiding restroom surcharges, floor-care
                exclusions, or inflated per-square-foot rates behind vague
                monthly quotes. OfficeCleaningCost.com was built so US office
                managers, operations leads, and small-business owners can verify
                fair market ranges before signing a multi-year service contract.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                By combining our interactive square-footage, restroom-count,
                flooring, and visit-frequency calculator with 150 US metro rate
                guides, side-by-side bid audit checklists, and practical reviews
                of commercial vacuums and janitorial supplies, this site helps
                decision-makers negotiate confidently and save both hours of
                vendor back-and-forth and thousands in annual facility spend.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/office-cleaning-cost-calculator/"
                  className="btn btn-buy !px-5 !py-2.5 text-xs"
                >
                  Open Cost Calculator
                </Link>
                <Link
                  href="/compare-cleaning-quotes/"
                  className="btn btn-ghost !px-5 !py-2.5 text-xs"
                >
                  Compare Cleaning Quotes
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* Band 2: Dark Visual Business Trajectory Showcase (ZERO external links to You Minox, Venzzio, Proflimsa) */}
        <section className="wrap pb-12 sm:pb-16">
          <div className="hero rounded-3xl p-7 sm:p-10 lg:p-12">
            <div className="hero-grid" aria-hidden="true" />
            <div className="relative z-10 space-y-8">
              <div className="max-w-3xl space-y-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#bef264]/30 bg-[#bef264]/10 px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#bef264]">
                  Business Track Record
                </span>
                <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Commercial Brand Trajectory Behind OfficeCleaningCost.com
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-white/80">
                  As a digital entrepreneur and builder of established brands,
                  Carlos Eden Lingan Borja brings operational rigor, cost
                  transparency, and real-world commercial management experience
                  from building and operating distinct business ventures:
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                <div className="glass p-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-extrabold text-white">
                      You Minox
                    </h3>
                    <span className="rounded-full bg-[#0284c7]/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#7dd3fc]">
                      Established Brand
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-white/75">
                    Specialized consumer-brand development built on product
                    positioning, e-commerce conversion systems, and repeatable
                    customer trust.
                  </p>
                </div>

                <div className="glass p-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-extrabold text-white">
                      Venzzio
                    </h3>
                    <span className="rounded-full bg-[#10b981]/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#6ee7b7]">
                      Brand Architecture
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-white/75">
                    End-to-end commercial identity, digital storefront growth,
                    and disciplined market positioning focused on long-term
                    customer value.
                  </p>
                </div>

                <div className="glass p-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-extrabold text-white">
                      Proflimsa
                    </h3>
                    <span className="rounded-full bg-[#84cc16]/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#bef264]">
                      Commercial Operations
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-white/75">
                    Hands-on operational standards, service-quality execution,
                    and commercial facility know-how that directly inform how we
                    audit janitorial scopes and costs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Band 3: Single Dofollow Founder Website Reference + Direct Contact Split */}
        <section className="wrap pb-8">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-3xl border border-[var(--line)] bg-occsky p-7 sm:p-8 space-y-4">
              <span className="eyebrow">Founder Hub</span>
              <h2 className="font-display text-2xl font-extrabold text-occink">
                Explore Founder Projects Beyond OfficeCleaningCost.com Rate
                Benchmarks
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                Alongside maintaining the 150-city janitorial pricing database
                and commercial cost calculators on OfficeCleaningCost.com,
                Charlie Lingan documents his broader digital publishing
                portfolio, brand ventures, and business insights directly at{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-bold text-occbluedeep underline decoration-[#0284c7]/50 underline-offset-4 hover:text-occink"
                >
                  charlielingan.com
                </a>
                , serving as his central personal and corporate reference point.
              </p>
              <div className="pt-1">
                <Link
                  href="/city-cleaning-costs/"
                  className="text-sm font-bold text-occbluedeep underline decoration-[#0284c7]/40 underline-offset-4 hover:text-occink"
                >
                  Browse all 150 US city cleaning cost guides →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 card card-static p-7 sm:p-8 space-y-4">
              <span className="eyebrow">Direct Communication</span>
              <h2 className="font-display text-2xl font-extrabold text-occink">
                Direct Editorial &amp; Business Contact for
                OfficeCleaningCost.com
              </h2>
              <p className="text-sm leading-relaxed text-slate-700">
                Have a question about our per-square-foot formulas, want to flag
                a local prevailing-wage update, or wish to discuss editorial
                corrections or commercial inquiries regarding
                OfficeCleaningCost.com? Write directly to the owner:
              </p>
              <div className="rounded-2xl border border-[var(--line)] bg-occsky p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                  Official Email Address
                </p>
                <a
                  href="mailto:info@charlielingan.com"
                  className="mt-1 inline-block font-display text-base font-extrabold text-occbluedeep underline decoration-[#0284c7]/50 underline-offset-4 hover:text-occink"
                >
                  info@charlielingan.com
                </a>
                <p className="mt-2 text-xs text-[var(--muted)]">
                  Direct channel for reader questions, benchmark corrections,
                  compliance notices, and business inquiries.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
