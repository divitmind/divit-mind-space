import type { Metadata } from "next";
import { HeroSection } from "@/components/homepage/hero-section";
import { TrustStrip } from "@/components/homepage/trust-strip";
import { ServicesSection } from "@/components/homepage/services-section";
import { TestimonialsSection } from "@/components/homepage/testimonials-section";
import { WhoNeedsItSection } from "@/components/homepage/who-needs-it-section";
import { HomeFaqSection } from "@/components/homepage/home-faq-section";
import { CtaSection } from "@/components/homepage/cta-section";
import { ExplorePivotsSection } from "@/components/homepage/explore-pivots-section";
import { sanityFetch } from "@/sanity/lib/live";
import { TOP_REVIEWS_QUERY, THERAPY_SERVICES_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";
import { ReviewsQueryResult, ServicesQueryResult } from "@/sanity/types";
import { APPROVED_METRICS, type SiteSettings, type FAQ } from "@/lib/types";
import {
  ORGANIZATION_REF,
  SITE_URL,
  SITE_LANGUAGE,
  WEBSITE_ID,
} from "@/lib/seo";

// Force dynamic rendering - always fetch fresh data from Sanity
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Divit MindSpace | Nurtured Minds, Independent Lives",
  description:
    "Divit MindSpace is a multidisciplinary mental health, neurodevelopment, and learning center in Bengaluru that supports children, teens, adults, and families through assessments (such as IQ, SLD, Adult Autism, ADHD, Depression), therapy, counseling, psychiatric consultations, special education, and physiotherapy.",
  keywords: [
    "mental health Bangalore",
    "neurodevelopmental care Bangalore",
    "physiotherapy Sarjapur Road",
    "clinical assessments Bangalore",
    "special education Bangalore",
    "autism support Bangalore",
    "ADHD counseling Bangalore",
    "adult mental health Bangalore",
    "teen counseling Bangalore",
    "child development center Bangalore",
    "integrative wellness Bangalore",
    "speech therapy Bangalore",
    "occupational therapy Bangalore",
    "ABA therapy Bangalore",
  ],
  alternates: {
    canonical: "https://divitmindspace.com",
  },
  openGraph: {
    type: "website",
    url: "https://divitmindspace.com",
    title: "Divit MindSpace | Leading Center for Mental Health & Neurodevelopment",
    description:
      "Multidisciplinary mental health, neurodevelopment, and learning center in Bengaluru supporting children, teens, adults, and families with assessments, therapy, counseling, psychiatric consultations, special education, and physiotherapy.",
    images: [
      {
        url: "/divit-mindspace-logo.png",
        width: 1200,
        height: 630,
        alt: "Divit MindSpace — Mental Health & Neurodevelopment",
      },
    ],
    siteName: "Divit MindSpace",
  },
  twitter: {
    card: "summary_large_image",
    title: "Divit MindSpace | Mental Health & Neurodevelopment",
    description:
      `Expert assessments, psychiatric consultations, physiotherapy, and ${APPROVED_METRICS.servicesCount} services for all ages in Sarjapur, Bangalore.`,
    images: ["/divit-mindspace-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: "Divit MindSpace",
  alternateName: "Divit MindSpace Bangalore",
  url: SITE_URL,
  inLanguage: SITE_LANGUAGE,
  publisher: ORGANIZATION_REF,
  description:
    "Divit MindSpace is a multidisciplinary mental health, neurodevelopment, and learning center in Bengaluru that supports children, teens, adults, and families through psychological, psychometric (such as IQ, SLD, Adult Autism, ADHD, Depression), developmental, and occupational therapy evaluations, therapy, counselling, psychiatric consultations, special education, social skills programs, physiotherapy, and community outreach including early-intervention awareness workshops, webinars, parent empowerment, and school and educator programs.",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/blogs?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

// Default FAQs for fallback when Sanity data isn't available
const defaultFaqs: FAQ[] = [
  {
    question: "Do I need a diagnosis or referral before booking at Divit MindSpace?",
    answer: "No referral or prior diagnosis is needed. You can book directly with us at our center in Sarjapur, Bangalore. If you have any existing reports from schools or doctors, bring them along—but they're not required to get started.",
  },
  {
    question: "My child is very young. Is it too early to seek help?",
    answer: "Early intervention is one of the most effective ways to support development. If you have concerns, it's never too early to consult our specialists in Bangalore. We work with children as young as 18 months at our center off Sarjapur Road.",
  },
  {
    question: "How soon will I see progress with therapy?",
    answer: "Every child is different. Some families notice changes within weeks, while others see gradual progress over months. Our Bangalore-based therapists set realistic milestones together and keep you informed throughout the journey.",
  },
  {
    question: "What if my child doesn't cooperate during sessions?",
    answer: "This is completely normal and expected. Our therapists at Divit MindSpace are trained to work with children at their own pace. We use play-based and child-led approaches to build trust before diving into structured activities.",
  },
  
  {
    question: "How are parents involved in their child's therapy journey?",
    answer: "We believe parents and caregivers are important partners in a child's development. Where appropriate, our team shares practical strategies and guidance that families can use at home, helping children practise new skills in everyday routines. We work with each family to make support meaningful beyond the therapy room.",
  },
  {
    question: "What happens during the first assessment at Divit MindSpace?",
    answer: "The first appointment is an opportunity to understand your concerns, your child's strengths, developmental history, and everyday needs. Depending on the reason for your visit, our specialists may recommend further assessment or discuss suitable support options. We'll explain the next steps so you know what to expect.",
  },
  {
    question: "Does Divit MindSpace offer support for teenagers and adults too?",
    answer: "Yes. Divit MindSpace supports children, teenagers, and adults, with services and care tailored to individual needs. If you're unsure which service is appropriate for your age or concerns, contact our team and we'll help you explore the available options.",
  },
  {
    question: "How do I know which therapy or support service is right for my child?",
    answer: "Every child has different strengths, needs, and goals. Depending on your concerns, our team can help you understand whether speech therapy, occupational therapy, behavioural support, special education, or another service may be appropriate. Recommendations should be based on your child's individual needs rather than a one-size-fits-all approach.",
  },

];

// FAQPage JSON-LD — includes Speakable specification so voice assistants
// (Google Assistant, Alexa, Siri) know which parts of the page to read aloud.
function generateFaqSchema(faqs: FAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#homepage-faq`,
    inLanguage: SITE_LANGUAGE,
    isPartOf: { "@id": WEBSITE_ID },
    about: ORGANIZATION_REF,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h3", "[role='region']"],
    },
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export default async function Page() {
  const [{ data: reviews }, { data: therapyServices }, { data: siteSettings }] = await Promise.all([
    sanityFetch({ query: TOP_REVIEWS_QUERY }),
    sanityFetch({ query: THERAPY_SERVICES_QUERY, tags: ["services"] }),
    sanityFetch<SiteSettings>({ query: SITE_SETTINGS_QUERY }),
  ]);

  const therapyServicesData = (therapyServices as ServicesQueryResult) ?? [];

  // Get FAQ data from Sanity with fallback
  // The homepage shows the first six; the full list lives on /faq.
  const homepageFaqs = (siteSettings?.homepage?.faqs?.length ? siteSettings.homepage.faqs : defaultFaqs).slice(0, 6);
  const faqTitle = siteSettings?.homepage?.faqTitle || "Frequently Asked Questions";

  // Generate FAQ Schema dynamically
  const faqJsonLd = generateFaqSchema(homepageFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <main>
        <HeroSection siteSettings={siteSettings} />
        <TrustStrip siteSettings={siteSettings} />
        <ServicesSection serviceCategories={siteSettings?.homepage?.serviceCategories} />
        <TestimonialsSection reviews={(reviews as ReviewsQueryResult) ?? []} />
        <WhoNeedsItSection
          title={siteSettings?.homepage?.whoNeedsItTitle}
          items={siteSettings?.homepage?.whoNeedsIt}
        />
        <ExplorePivotsSection />
        <HomeFaqSection faqs={homepageFaqs} title={faqTitle} />
        <CtaSection className="pt-5 pb-10 lg:pt-7 lg:pb-14" />
      </main>
    </>
  );
}
