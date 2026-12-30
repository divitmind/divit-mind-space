// Three-way comparison (the [pair] template only handles two conditions).
import type { Metadata } from "next";
import Link from "next/link";
import { ORGANIZATION_REF, SITE_LANGUAGE, SITE_URL, WEBSITE_ID } from "@/lib/seo";
import { InlineCtaBlock } from "@/components/inline-cta-block";

const TITLE = "Stress, Anxiety or Depression: how the symptoms show up";
const DESCRIPTION =
  "How stress, anxiety and depression differ, how long they last, and how the symptoms show up in children, teenagers and adults.";
const PAGE_URL = `${SITE_URL}/compare/stress-anxiety-or-depression`;

const ROWS = [
  { label: "What it is", stress: "A reaction to a demand or pressure", anxiety: "Ongoing worry or fear, often out of proportion to the situation", depression: "Persistent low mood or loss of interest" },
  { label: "How long it lasts", stress: "Usually eases when the pressure eases", anxiety: "Can continue without a clear trigger", depression: "Does not lift on its own; symptoms last two weeks or more" },
  { label: "Thoughts", stress: "“I can’t keep up”", anxiety: "“What if something goes wrong?”", depression: "“Nothing will get better”" },
  { label: "Body", stress: "Tension, headaches, poor sleep", anxiety: "Racing heart, restlessness, stomach upset", depression: "Low energy, changes in sleep and appetite" },
  { label: "Behaviour", stress: "Irritability, trouble focusing", anxiety: "Avoiding situations, seeking reassurance", depression: "Withdrawing, losing interest in usual activities" },
  { label: "In children", stress: "Tantrums, clinginess, stomach aches", anxiety: "School refusal, separation fears, frequent worries", depression: "Irritability more than sadness, withdrawal, a drop in school performance" },
  { label: "In teenagers", stress: "Exam and peer pressure, mood swings", anxiety: "Social worries, panic, avoiding school", depression: "Irritability or anger, sleep changes, falling grades, withdrawal" },
  { label: "In adults", stress: "Work or relationship strain, exhaustion", anxiety: "Constant worry, difficulty relaxing", depression: "Hopelessness, loss of interest, trouble concentrating" },
];

const COLUMNS = [
  { key: "stress", name: "Stress" },
  { key: "anxiety", name: "Anxiety" },
  { key: "depression", name: "Depression" },
] as const;

export const metadata: Metadata = {
  title: `${TITLE} | Divit MindSpace`,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/divit-mindspace-logo.png", width: 1200, height: 630, alt: TITLE }],
    siteName: "Divit MindSpace",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Conditions", item: `${SITE_URL}/conditions` },
        { "@type": "ListItem", position: 3, name: "Compare", item: `${SITE_URL}/compare` },
        { "@type": "ListItem", position: 4, name: TITLE, item: PAGE_URL },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: SITE_LANGUAGE,
      isPartOf: { "@id": WEBSITE_ID },
      provider: ORGANIZATION_REF,
    },
  ],
};

export default function StressAnxietyDepressionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="bg-[#FAF9F5] min-h-screen">
        <div className="bg-cream/50 border-b border-green/10">
          <div className="container mx-auto px-4 py-4">
            <nav className="flex flex-wrap items-center gap-2 text-sm text-green/60">
              <Link href="/" className="hover:text-green transition-colors">Home</Link>
              <span>/</span>
              <Link href="/conditions" className="hover:text-green transition-colors">Conditions</Link>
              <span>/</span>
              <Link href="/compare" className="hover:text-green transition-colors">Compare</Link>
            </nav>
          </div>
        </div>

        <section className="pt-8 pb-6 lg:pt-12 lg:pb-10">
          <div className="container mx-auto px-4">
            <h1
              className="max-w-3xl mx-auto text-center text-3xl md:text-4xl lg:text-5xl font-serif text-black leading-tight italic"
              style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
            >
              {TITLE}
            </h1>
          </div>
        </section>

        <section className="pb-8 lg:pb-10">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto space-y-4">
              <div className="hidden md:grid grid-cols-[150px_1fr_1fr_1fr] gap-4 px-5" aria-hidden="true">
                <span />
                {COLUMNS.map((c) => (
                  <span key={c.key} className="text-lg font-semibold text-[#7A9A7D]">{c.name}</span>
                ))}
              </div>
              {ROWS.map((row) => (
                <div key={row.label} className="grid grid-cols-1 md:grid-cols-[150px_1fr_1fr_1fr] gap-3 md:gap-4 bg-white rounded-2xl border border-black/5 p-5">
                  <h2 className="font-bold text-black/60 text-xs uppercase tracking-widest md:pt-1">{row.label}</h2>
                  {COLUMNS.map((c) => (
                    <p key={c.key} className="text-sm text-black/70 leading-relaxed">
                      <span className="font-semibold text-black/90 md:sr-only">{c.name}: </span>
                      {row[c.key]}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            <div className="max-w-5xl mx-auto mt-6 bg-white rounded-2xl border border-[#7A9A7D]/30 p-5 text-sm text-black/70 leading-relaxed">
              If you or someone close to you is distressed, please seek help now. Call{" "}
              <a href="tel:14416" className="font-semibold text-[#5F7F62] underline underline-offset-2">Tele-MANAS on 14416</a>,{" "}
              <a href="tel:18602662345" className="font-semibold text-[#5F7F62] underline underline-offset-2">Vandrevala Foundation on 1860-2662-345</a> or{" "}
              <a href="tel:18005990019" className="font-semibold text-[#5F7F62] underline underline-offset-2">Kiran on 1800-599-0019</a>.
            </div>
          </div>
        </section>

        <section className="pt-4 pb-12 lg:pt-6 lg:pb-16">
          <div className="container mx-auto px-4">
            <InlineCtaBlock />
          </div>
        </section>
      </div>
    </>
  );
}
