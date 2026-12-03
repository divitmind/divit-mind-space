import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { sanityFetch } from "@/sanity/lib/live";
import { SINGLE_SERVICE_QUERY, ALL_SERVICE_SLUGS_QUERY, ALL_SERVICES_QUERY, RELATED_SERVICES_QUERY, SPECIALISTS_QUERY } from "@/sanity/lib/queries";
import { ServiceExperts, type SpecialistCategoryGroup } from "@/components/services/service-experts";
import { ServiceFAQ } from "@/components/services/service-faq";
import { CheckCircle2, Sparkles } from "lucide-react";
import type { Specialist } from "@/sanity/types";
import { CONDITION_PIVOTS, LOCATION_PIVOTS } from "@/lib/seo-pivots";
import { HOWTO_ARTICLES, SERVICE_TO_HOWTO } from "@/lib/howto";
import { PortableText, type PortableTextBlock } from "next-sanity";
import { portableTextComponents } from "@/components/portable-text-components";
import { getServiceBySlug, type ServiceData as StaticServiceData } from "@/lib/services-data";
import { AudienceTabs } from "@/components/services/audience-tabs";
import { InlineCtaBlock } from "@/components/inline-cta-block";
import { PsychiatricConsultationView } from "@/components/services/psychiatric-consultation-view";

// Force dynamic rendering - always fetch fresh data from Sanity
export const dynamic = "force-dynamic";

interface ServiceData {
  _id: string;
  title: string;
  slug: { current: string };
  description: string;
  category: string;
  demographics?: string[];
  image?: {
    asset?: { url: string };
    alt?: string;
  };
  overview?: string;
  benefits?: string[];
  whatToExpect?: string[];
  whoIsItForTitle?: string;
  whoIsItFor?: string[];
  body?: PortableTextBlock[];
  duration?: string;
  format?: string;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
  };
  faqs?: { question: string; answer: string }[];
  audienceSections?: {
    audienceType: "children" | "teens" | "adults" | "geriatrics";
    title: string;
    shortDescription?: string;
    overview?: string;
    whoIsItForIntro?: string;
    whoIsItFor?: string[];
    benefits?: string[];
    expectationsIntro?: string;
    expectations?: string[];
    supportedItemsTitle?: string;
    supportedItemsIntro?: string;
    supportedItems?: (string | { heading?: string; items: string[] })[];
    approachItems?: string[];
    whyChooseItems?: string[];
    additionalSections?: { title: string; intro?: string; items: string[]; color?: string; position?: 'bottom' }[];
  }[];
  ctaOverride?: {
    title?: string;
    description?: string;
    buttonText?: string;
  };
  onDemand?: boolean;
  specialists?: Specialist[];
  approachItems?: string[];
  whyChooseItems?: string[];
  additionalSections?: { title: string; intro?: string; items: string[]; color?: string; position?: 'bottom' }[];
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const { data: slugs } = await sanityFetch({
    query: ALL_SERVICE_SLUGS_QUERY,
    tags: ["services"],
  }) as { data: { slug: string }[] | null };

  const sanitySlugs = (slugs || []).map((item) => item.slug);
  
  // We need to get all static slugs. Since we don't have a direct export of the array,
  // we can use the REQUIRE approach but let's make it more robust if possible.
  // Actually, let's just add "physiotherapy-services" manually if we have to, 
  // or better, export the services array from services-data.ts.
  
  // Let's try to see if we can just import it.
  const allSlugs = new Set([...sanitySlugs]);
  
  // Group Therapy is our primary static one for now
  allSlugs.add("group-therapy-sessions");
  allSlugs.add("psychiatric-consultation");

  return Array.from(allSlugs).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  let { data: service } = await sanityFetch({
    query: SINGLE_SERVICE_QUERY,
    params: { slug },
    tags: ["services"],
  }) as { data: ServiceData | null };

  const staticService = getServiceBySlug(slug);

  if (!service && !staticService) {
    return {
      title: "Service Not Found",
    };
  }

  // Create a minimal service object if Sanity data is missing
  if (!service && staticService) {
    service = {
      _id: `static-${slug}`,
      title: staticService.title,
      slug: { current: slug },
      description: staticService.description,
      category: staticService.category,
      overview: staticService.content.overview,
    };
  }

  if (!service) return { title: "Service Not Found" };

  if (staticService) {
    if (slug === "psychiatric-consultation" || slug === "group-therapy-sessions" || slug === "psychoeducational-assessments" || slug === "cbt-cognitive-behavioral-therapy" || slug === "cognitive-behavioral-therapy-cbt" || slug === "counselling" || slug === "behavioral-therapy" || slug === "cognitive-therapy" || slug === "psychometric-assessments" || slug === "school-readiness-program" || slug === "wheelchair-training" || slug === "gym--sports-injury-sessions" || slug === "pain-management" || slug === "summer-camp" || slug === "special-education--remedial-sessions" || slug === "sensory-integration-program" || slug === "post-surgical-rehabilitation" || slug === "pain-modalities" || slug === "nios-support-program" || slug === "early-intervention-program" || slug === "customized-workshops" || slug === "certificate-in-special-education" || slug === "diploma-in-special-education" || slug === "ecce-early-childhood-care-and-education") {
      service.title = staticService.title;
      service.description = staticService.description;
      if (service.seo) {
        service.seo.metaTitle = staticService.title;
        service.seo.metaDescription = staticService.description;
      }
    }
  }

  const serviceUrl = `https://divitmindspace.com/services/${service.slug.current}`;
  const title = service.seo?.metaTitle || service.title;
  const description = service.seo?.metaDescription || service.description;
  const ogImage = service.image?.asset?.url || "https://divitmindspace.com/divit-mindspace-logo.png";
  const ogAlt = service.image?.alt || `${service.title} at Divit MindSpace`;

  return {
    title: `${title} | Divit MindSpace`,
    description: description,
    openGraph: {
      title: title,
      description: description,
      type: "website",
      url: serviceUrl,
      siteName: "Divit MindSpace",
      images: [{ url: ogImage, alt: ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: [ogImage],
    },
    alternates: {
      canonical: serviceUrl,
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;

  let { data: service } = await sanityFetch({
    query: SINGLE_SERVICE_QUERY,
    params: { slug },
    tags: ["services"],
  }) as { data: ServiceData | null };

  const staticService = getServiceBySlug(slug);

  if (!service && !staticService) {
    notFound();
  }

  // Create a minimal service object if Sanity data is missing
  if (!service && staticService) {
    service = {
      _id: `static-${slug}`,
      title: staticService.title,
      slug: { current: slug },
      description: staticService.description,
      category: staticService.category,
      overview: staticService.content.overview,
      demographics: staticService.demographics,
    } as ServiceData;
  }

  if (!service) notFound();

  // Merge with static data
  if (staticService) {
    const staticContent = staticService.content as StaticServiceData["content"];

    // SPECIAL CASE: For Group Therapy, Psychoeducational Assessments, CBT, Counselling & Behavioral Therapy, prioritize static data for audience tabs and layout
    if (slug === "psychiatric-consultation" || slug === "group-therapy-sessions" || slug === "psychoeducational-assessments" || slug === "cbt-cognitive-behavioral-therapy" || slug === "cognitive-behavioral-therapy-cbt" || slug === "counselling" || slug === "behavioral-therapy" || slug === "cognitive-therapy" || slug === "psychometric-assessments" || slug === "school-readiness-program" || slug === "wheelchair-training" || slug === "gym--sports-injury-sessions" || slug === "pain-management" || slug === "summer-camp" || slug === "special-education--remedial-sessions" || slug === "sensory-integration-program" || slug === "post-surgical-rehabilitation" || slug === "pain-modalities" || slug === "nios-support-program" || slug === "early-intervention-program" || slug === "customized-workshops" || slug === "certificate-in-special-education" || slug === "diploma-in-special-education" || slug === "ecce-early-childhood-care-and-education") {
      service.title = staticService.title;
      service.description = staticService.description;
      service.overview = staticContent.overview;
      service.audienceSections = staticContent.audienceSections;
      service.benefits = staticContent.benefits;
      service.whatToExpect = staticContent.whatToExpect;
      service.whoIsItFor = staticContent.whoIsItFor;
      service.approachItems = staticContent.approachItems;
      service.whyChooseItems = staticContent.whyChooseItems;
      service.additionalSections = staticContent.additionalSections;
      service.faqs = staticContent.faqs || service.faqs;
      service.demographics = staticService.demographics;
    } else {
      // Fallback logic for other services: prefer Sanity, but use static data if Sanity is empty
      if (!service.description) service.description = staticService.description;
      if (!service.overview) service.overview = staticContent.overview;
      if (!service.benefits || service.benefits.length === 0) service.benefits = staticContent.benefits;
      if (!service.whatToExpect || service.whatToExpect.length === 0) service.whatToExpect = staticContent.whatToExpect;
      if (!service.whoIsItFor || service.whoIsItFor.length === 0) service.whoIsItFor = staticContent.whoIsItFor;
      if (!service.audienceSections || service.audienceSections.length === 0) {
        service.audienceSections = staticContent.audienceSections;
      }
      if (!service.duration) service.duration = staticContent.duration;
      if (!service.format) service.format = staticContent.format;
      if (!service.additionalSections || service.additionalSections.length === 0) {
        service.additionalSections = staticContent.additionalSections;
      }
      if (!service.faqs || service.faqs.length === 0) {
        if (staticContent.faqs) service.faqs = staticContent.faqs;
      }
    }
  }

  const { data: relatedData } = (await sanityFetch({
    query: RELATED_SERVICES_QUERY,
    params: { category: service.category, currentSlug: service.slug.current },
    tags: ["services"],
  })) as { data: { _id: string; title: string; slug: string; description: string; category: string }[] | null };
  const related = relatedData ?? [];

  const addressedConditions = CONDITION_PIVOTS.filter((c) =>
    c.serviceSlugs.includes(service.slug.current),
  );

  const howtoSlug = SERVICE_TO_HOWTO[service.slug.current];
  const howtoArticle = howtoSlug
    ? HOWTO_ARTICLES.find((a) => a.slug === howtoSlug)
    : undefined;

  const categoryLabels: Record<string, string> = {
    assessments: "Assessments Hub",
    therapy: "Therapy",
    guidance: "Counselling",
    programs: "Program",
    physiotherapy: "Physiotherapy",
  };

  const hasAudienceSections = service.audienceSections && service.audienceSections.length > 0;
  const hasUniversalContent = (service.benefits?.length || service.whatToExpect?.length || service.whoIsItFor?.length);

  // Extract approach and why choose from first audience section if not at top level (for Sanity compatibility)
  const approachItems = service.approachItems || service.audienceSections?.[0]?.approachItems;
  const whyChooseItems = service.whyChooseItems || service.audienceSections?.[0]?.whyChooseItems;

  let demographics = service.demographics && service.demographics.length > 0 
    ? service.demographics 
    : ["Children", "Adolescents", "Adults"];

  // FORCE REMOVAL OF TEENS for Group Therapy Sessions
  if (slug === "group-therapy-sessions") {
    if (service.audienceSections) {
      service.audienceSections = service.audienceSections.filter(s => s.audienceType !== "teens");
    }
    demographics = demographics.filter(d => !d.toLowerCase().includes("teen") && !d.toLowerCase().includes("adolescent"));
  }

  // Helper to render text with markdown-style bold (**text**)
  const renderTextWithBold = (text: string) => {
    if (!text) return null;
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-bold">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  // Helper: Smart Bold Parsing (Before Colon or Em-Dash) + Markdown Bold
  const renderItemText = (text: string) => {
    if (!text) return null;

    // First, strip markdown header artifacts if they exist
    const cleanText = text.replace(/^#+\s*/, '');
    
    // Check for markdown bold since it's explicit
    if (cleanText.includes('**')) {
      return renderTextWithBold(cleanText);
    }

    const colonIndex = cleanText.indexOf(':');
    const dashIndex = cleanText.indexOf('—');
    
    let separatorIndex = -1;
    if (colonIndex !== -1 && dashIndex !== -1) {
      separatorIndex = Math.min(colonIndex, dashIndex);
    } else if (colonIndex !== -1) {
      separatorIndex = colonIndex;
    } else if (dashIndex !== -1) {
      separatorIndex = dashIndex;
    }

    if (separatorIndex === -1) {
      if (cleanText.includes('\n\n')) {
        return (
          <span className="space-y-3 block">
            {cleanText.split('\n\n').map((para, pIdx) => (
              <span key={pIdx} className="block">{para}</span>
            ))}
          </span>
        );
      }
      return cleanText;
    }

    const boldPrefix = cleanText.slice(0, separatorIndex + 1);
    const rest = cleanText.slice(separatorIndex + 1);

    if (rest.includes('\n\n')) {
      const paragraphs = rest.split('\n\n');
      return (
        <span className="space-y-3 block">
          <span className="block">
            <strong className="text-black font-bold">{boldPrefix}</strong>
            {paragraphs[0]}
          </span>
          {paragraphs.slice(1).map((p, pIdx) => (
            <span key={pIdx} className="block">{p}</span>
          ))}
        </span>
      );
    }

    return (
      <>
        <strong className="text-black font-bold">{boldPrefix}</strong>
        {rest}
      </>
    );
  };
  const isCustomLayout = slug === "school-readiness-program" || slug === "wheelchair-training" || slug === "gym--sports-injury-sessions" || slug === "pain-management" || slug === "summer-camp" || slug === "special-education--remedial-sessions" || slug === "sensory-integration-program" || slug === "post-surgical-rehabilitation" || slug === "pain-modalities" || slug === "nios-support-program" || slug === "early-intervention-program" || slug === "customized-workshops" || slug === "certificate-in-special-education" || slug === "diploma-in-special-education" || slug === "ecce-early-childhood-care-and-education";
  const outcomeSpan = isCustomLayout ? "lg:col-span-5" : "lg:col-span-4";
  const overviewSpan = isCustomLayout ? "lg:col-span-7" : "lg:col-span-8";
  const outcomePadding = isCustomLayout ? "p-6 lg:py-6 lg:px-8" : "p-6 lg:p-12";
  const overviewPadding = isCustomLayout ? "p-6 lg:py-6 lg:px-10" : "p-6 lg:p-12";
  const contentJustify = isCustomLayout ? "justify-start" : "justify-center";
  const headerMargin = isCustomLayout ? "lg:mt-2 mb-6" : "lg:-mt-6 mb-6";

  // Resolve specialists for Assessment categories
  let specialistGroups: SpecialistCategoryGroup[] | undefined;
  let serviceSpecialists = service.specialists || [];

  if (slug === "psychometric-assessments" || slug === "psychoeducational-assessments") {
    const { data: allSpecialistsData } = (await sanityFetch({
      query: SPECIALISTS_QUERY,
      tags: ["specialists"],
    })) as { data: Specialist[] | null };

    const specialistMap = new Map<string, Specialist>();

    (allSpecialistsData || []).forEach((s) => {
      const slugKey = typeof s.slug === "string" ? s.slug : s.slug?.current;
      if (slugKey) specialistMap.set(slugKey, s);
      if (s._id) specialistMap.set(s._id, s);
    });

    (service.specialists || []).forEach((s) => {
      const slugKey = typeof s.slug === "string" ? s.slug : s.slug?.current;
      if (slugKey && !specialistMap.has(slugKey)) specialistMap.set(slugKey, s);
      if (s._id && !specialistMap.has(s._id)) specialistMap.set(s._id, s);
    });

    const getSpecialist = (slugKey: string): Specialist | undefined => {
      return (
        specialistMap.get(slugKey) ||
        specialistMap.get(slugKey.replace(/^dr-/, "")) ||
        specialistMap.get(`dr-${slugKey}`)
      );
    };

    if (slug === "psychometric-assessments") {
      specialistGroups = [
        {
          categoryTitle: "Psychometric Assessments in Children & Adolescents",
          specialists: [
            getSpecialist("akhila-r-n"),
            getSpecialist("dr-pavithra-lakshmi-narasimhan"),
            getSpecialist("ankita-bhatnagar"),
            getSpecialist("mohamed-nowful"),
          ].filter((s): s is Specialist => Boolean(s)),
        },
        {
          categoryTitle: "Psychometric Assessments in Adults & Geriatrics",
          specialists: [
            getSpecialist("dr-pavithra-lakshmi-narasimhan"),
            getSpecialist("ankita-bhatnagar"),
            getSpecialist("mohamed-nowful"),
            getSpecialist("srinithi-s-o-"),
          ].filter((s): s is Specialist => Boolean(s)),
        },
      ];
      serviceSpecialists = [
        ...specialistGroups[0].specialists,
        ...specialistGroups[1].specialists,
      ];
    } else if (slug === "psychoeducational-assessments") {
      specialistGroups = [
        {
          categoryTitle: "Psychoeducational Assessments",
          specialists: [
            getSpecialist("ankita-bhatnagar"),
            getSpecialist("akhila-r-n"),
            getSpecialist("mohamed-nowful"),
            getSpecialist("dr-pavithra-lakshmi-narasimhan"),
          ].filter((s): s is Specialist => Boolean(s)),
        },
      ];
      serviceSpecialists = specialistGroups[0].specialists;
    }
  }

  let categoryCounts: Record<string, number> | undefined;
  if (slug === "psychiatric-consultation") {
    const { data: allServicesData } = (await sanityFetch({
      query: ALL_SERVICES_QUERY,
      tags: ["services"],
    })) as {
      data: { _id: string; title: string; slug?: { current?: string }; category?: string }[] | null;
    };

    const rawServices = [...(allServicesData || [])];
    if (
      !rawServices.some(
        (s) => s.slug?.current === "psychiatric-consultation" || s.title === "Psychiatric Consultation"
      )
    ) {
      rawServices.push({
        _id: "service-psychiatric-consultation",
        title: "Psychiatric Consultation",
        slug: { current: "psychiatric-consultation" },
        category: "assessments",
      });
    }

    const counts: Record<string, number> = { all: rawServices.length };
    rawServices.forEach((s) => {
      let cat = s.category || "assessments";
      if (s.title === "Psychiatric Consultation" || s.slug?.current === "psychiatric-consultation") {
        cat = "assessments";
      }
      if (s.title === "Customized Workshops" || s.title === "Parental Training Program") {
        cat = "programs";
      }
      if (
        cat === "assessments" &&
        (s.slug?.current === "psychiatric-consultation" || s.title === "Psychiatric Consultation")
      ) {
        return;
      }
      counts[cat] = (counts[cat] || 0) + 1;
    });
    categoryCounts = counts;
  }

  return (
    <div className={slug === "psychiatric-consultation" ? "bg-[#FDFBF7] min-h-screen" : "bg-[#FAF9F5] min-h-screen"}>
      {/* Breadcrumb - Absolute Tightness */}
      <div className="bg-cream/50 border-b border-green/10">
        <div className="container mx-auto px-4 py-0.5 lg:py-1">
          <nav className="flex items-center gap-2 text-[9px] lg:text-[10px] text-green/60 uppercase tracking-[0.2em] font-bold">
            <Link href="/" className="hover:text-green transition-colors">
              Home
            </Link>
            <span className="text-green/20">/</span>
            <Link href="/services" className="hover:text-green transition-colors">
              Services
            </Link>
            <span className="text-green/20">/</span>
            <span className="text-green">{service.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section - Skipped for Psychiatric Consultation which uses Assessments Hub layout hero */}
      {slug !== "psychiatric-consultation" && (
        <section className="pt-0 pb-0 lg:pt-0 lg:pb-0">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-2">
                <h1
                  className={`font-serif text-green mt-1 lg:mt-2 leading-tight ${
                    slug === "certificate-in-special-education" || slug === "diploma-in-special-education" || slug === "ecce-early-childhood-care-and-education" || slug === "special-education--remedial-sessions"
                      ? "text-2xl md:text-3xl lg:text-4xl"
                      : "text-3xl md:text-4xl lg:text-5xl"
                  }`}
                  style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
                >
                  {service.title}
                </h1>
                
                {/* Smart Tagging: Hide badge if we have multiple audience tabs below */}
                {(service.audienceSections?.length || 0) <= 1 && (
                  <div className="flex items-center gap-2 mb-1.5 lg:mb-2">
                    <div className="px-4 py-2 lg:px-6 lg:py-2.5 bg-gradient-to-r from-green/[0.04] to-green/[0.01] border border-green/10 rounded-full flex items-center gap-4 group hover:bg-green/[0.08] hover:border-green/20 transition-all duration-500 cursor-default shadow-sm shadow-green/5">
                      <span className="text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.25em] text-green/80 whitespace-nowrap flex items-center gap-2">
                        <span className="text-green/50 font-serif italic tracking-normal normal-case text-[13px] lg:text-[14px] mr-1.5 border-r border-green/10 pr-3 py-0.5">Helping</span>
                        <div className="flex items-center gap-2.5">
                          {demographics.map((d, i) => (
                            <div key={d} className="flex items-center gap-2.5">
                              <span className="text-black/70 group-hover:text-green transition-colors duration-300">{d}</span>
                              {i !== demographics.length - 1 && (
                                <div className="w-1 h-1 rounded-full bg-green/20 shrink-0" />
                              )}
                            </div>
                          ))}
                        </div>
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Content Section */}
      {slug === "psychiatric-consultation" ? (
        <PsychiatricConsultationView title={service.title} categoryCounts={categoryCounts} />
      ) : (
        <section className="pt-0 pb-0 lg:pt-0 lg:pb-0 bg-cream">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
                {/* Global Overview Section (Shown for multi-audience services) */}
            {hasAudienceSections && service.audienceSections!.length > 1 && service.overview && (
              <div className="mb-0 lg:mb-2 pt-0 lg:pt-0">
                {/* Duo-Grid Style Consistency - Side-by-Side Grid with 4:8 Ratio for better vertical balance */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 mb-10 lg:mb-12 items-stretch">
                  {/* Primary Outcome (Green Box) */}
                  <div className={`${outcomeSpan} bg-green ${outcomePadding} rounded-[2.5rem] text-white shadow-xl shadow-green/10 relative overflow-hidden group flex flex-col`}>
                    <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-700 pointer-events-none"> 
                      <Sparkles className="w-48 h-48 text-white" />
                    </div>
                    <div className="relative z-10 flex flex-col flex-1">
                      <div className={headerMargin}>
                        <p className="text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.3em] text-white/70">Primary Outcome</p>
                      </div>
                      <div className={`flex-1 flex flex-col ${contentJustify}`}>
                        <p className="text-2xl lg:text-3xl font-serif italic leading-[1.4] font-bold text-white">
                          {renderTextWithBold(service.description)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Overview (White Box) */}
                  <div className={`${overviewSpan} bg-white rounded-[2.5rem] border border-black/[0.03] shadow-[0_8px_30px_rgb(0,0,0,0.02)] ${overviewPadding} relative overflow-hidden flex flex-col`}>
                    <div className="relative z-10 flex flex-col flex-1">
                      <div className={headerMargin}>
                        <h3 className="text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.3em] text-green/60">Overview</h3>
                      </div>
                      <div className={`flex-1 flex flex-col ${contentJustify}`}>
                        <p className="text-black/70 text-base lg:text-lg leading-relaxed font-medium italic whitespace-pre-wrap">
                          {renderTextWithBold(service.overview)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Main Content Flow: Audience-Specific Tabs */}
            {hasAudienceSections ? (
              <div className="mb-12 lg:mb-16">
                <AudienceTabs 
                  sections={service.audienceSections || []} 
                  globalOverview={service.overview}
                  isMultiAudience={service.audienceSections!.length > 1}
                  universalBenefits={undefined}
                  universalExpectations={undefined}
                  globalApproachItems={approachItems}
                  globalWhyChooseItems={whyChooseItems}
                  globalAdditionalSections={service.additionalSections}
                />
              </div>
            ) : hasUniversalContent ? (
              <div className="space-y-8 lg:space-y-10 mb-10 lg:mb-12">
                {/* Duo-Grid Style Consistency - Side-by-Side Grid with 4:8 Ratio */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 mb-10 lg:mb-12 items-stretch">
                  {/* Primary Outcome (Green Box) */}
                  <div className={`${outcomeSpan} bg-green ${outcomePadding} rounded-[2.5rem] text-white shadow-xl shadow-green/10 relative overflow-hidden group flex flex-col`}>
                    <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-700 pointer-events-none"> 
                      <Sparkles className="w-48 h-48 text-white" />
                    </div>
                    <div className="relative z-10 flex flex-col flex-1">
                      <div className={headerMargin}>
                        <p className="text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.3em] text-white/70">Primary Outcome</p>
                      </div>
                      <div className={`flex-1 flex flex-col ${contentJustify}`}>
                        <p className="text-2xl lg:text-3xl font-serif italic leading-[1.4] font-bold text-white">
                          {renderTextWithBold(service.description)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Overview (White Box) */}
                  <div className={`${overviewSpan} bg-white rounded-[2.5rem] border border-black/[0.03] shadow-[0_8px_30px_rgb(0,0,0,0.02)] ${overviewPadding} relative overflow-hidden flex flex-col`}>
                    <div className="relative z-10 flex flex-col flex-1">
                      <div className={headerMargin}>
                        <h3 className="text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.3em] text-green/60">Overview</h3>
                      </div>
                      <div className={`flex-1 flex flex-col ${contentJustify}`}>
                        <p className="text-black/70 text-base lg:text-lg leading-relaxed font-medium italic whitespace-pre-wrap">
                          {renderTextWithBold(service.overview || "")}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Benefits & Expectations Duo-Grid (Priority: Universal) */}
                {((service.benefits?.length) || (service.whatToExpect?.length)) ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-8">
                    {/* Benefits Card (Sage Tint) */}
                    {service.benefits && service.benefits.length > 0 && (
                      <div className="rounded-[2.5rem] flex flex-col h-full bg-[#7A9A7D]/5 border border-[#7A9A7D]/10 px-5 py-8 lg:px-10 lg:py-12">
                        <div className="-mt-6 lg:-mt-10 mb-4 lg:mb-6 flex flex-col">
                          <h3 className="text-lg lg:text-xl font-serif text-green flex items-baseline flex-wrap gap-x-3">
                            <span>
                              {slug === "wheelchair-training" || slug === "post-surgical-rehabilitation" || slug === "pain-modalities" || slug === "certificate-in-special-education" || slug === "diploma-in-special-education" || slug === "ecce-early-childhood-care-and-education"
                                ? "What You Will Gain"
                                : slug === "nios-support-program"
                                ? "What the Student Will Gain"
                                : slug === "early-intervention-program"
                                ? "What Your Child & Family Will Gain"
                                : slug === "sensory-integration-program"
                                ? "What You or Your Child Will Gain"
                                : slug === "customized-workshops"
                                ? "What Participants Will Gain"
                                : "What Your Child Will Gain"}
                            </span>
                          </h3>
                        </div>

                        <ul className="flex flex-col gap-y-3 flex-1">
                          {service.benefits.map((item, i) => (
                            <li key={i} className="flex items-start bg-white/50 backdrop-blur-sm pl-3 pr-4 py-4 lg:pl-3 lg:pr-4 lg:py-4 rounded-2xl border border-green/5 gap-2.5 h-fit">
                              <CheckCircle2 className="w-5 h-5 text-green shrink-0 mt-0.5" />
                              <span className="text-[14px] lg:text-[16px] text-black/70 font-medium leading-relaxed">
                                {renderItemText(item)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {/* Expectations Card (Sage Tint) */}
                    {service.whatToExpect && service.whatToExpect.length > 0 && (
                      <div className="rounded-[2.5rem] flex flex-col h-full bg-[#7A9A7D]/5 border border-[#7A9A7D]/10 px-5 py-8 lg:px-10 lg:py-12">
                        <div className="-mt-6 lg:-mt-10 mb-4 lg:mb-6 flex flex-col">
                          <h3 className="text-lg lg:text-xl font-serif text-green flex items-baseline flex-wrap gap-x-3">
                            <span>What to Expect</span>
                          </h3>
                        </div>

                        <ul className="flex flex-col gap-y-3 flex-1">
                          {service.whatToExpect.map((item, i) => (
                            <li key={i} className="flex items-start bg-white/50 backdrop-blur-sm pl-3 pr-4 py-4 lg:pl-3 lg:pr-4 lg:py-4 rounded-2xl border border-green/5 gap-2.5 h-fit">
                              <CheckCircle2 className="w-5 h-5 text-green shrink-0 mt-0.5" />
                              <span className="text-[14px] lg:text-[16px] text-black/70 font-medium leading-relaxed">
                                {renderItemText(item)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ) : null}

                {/* Clean Lists for the rest (Is This Right for You, Why Choose Us, etc.) */}
                <div className="space-y-6 pt-4">
                  {/* Clean List: Is This Right for You? */}
                  {service.whoIsItFor && service.whoIsItFor.length > 0 && (
                    <div className="flex flex-col w-full">
                      <div className="mb-6 border-l-2 border-green/20 pl-4">
                        <h3 className="text-xl lg:text-2xl font-serif text-green italic">
                          {slug === "wheelchair-training" || slug === "post-surgical-rehabilitation" || slug === "pain-modalities" || slug === "nios-support-program"
                            ? "Is This the Right Support for You?"
                            : slug === "sensory-integration-program"
                            ? "Is This the Right Support for You or Your Child?"
                            : slug === "customized-workshops"
                            ? "When to Reach Out for Customized Workshops"
                            : slug === "certificate-in-special-education" || slug === "diploma-in-special-education" || slug === "ecce-early-childhood-care-and-education"
                            ? "Who Is This Course For?"
                            : "Is This the Right Support for Your Child?"}
                        </h3>
                      </div>
                      <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-4">
                        {service.whoIsItFor.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 py-1">
                            <CheckCircle2 className="w-5 h-5 text-green shrink-0 mt-0.5 opacity-80" />
                            <span className="text-[15px] lg:text-[16px] text-black/70 font-medium leading-relaxed">
                              {renderItemText(item)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Additional Universal Sections (Like Why Choose Us) */}
                  {/* Top Additional Sections */}
                  {service.additionalSections && service.additionalSections.filter(s => s.position !== 'bottom').length > 0 && (
                    <div className="pt-4 border-t border-green/10 space-y-8">
                      {service.additionalSections.filter(s => s.position !== 'bottom').map((section, idx) => {
                        const isGoal = section.title.toLowerCase() === "goal";
                        if (isGoal) {
                          return (
                            <div key={idx} className="w-full py-6 border-y border-green/10 my-4">
                              <p className="text-[15px] lg:text-[17px] text-black/70 font-medium leading-relaxed italic">
                                <span className="font-serif font-bold text-green not-italic text-lg lg:text-xl mr-3">Goal:</span>
                                {renderItemText(section.items[0])}
                              </p>
                            </div>
                          );
                        }
                        return (
                          <div key={idx} className="flex flex-col w-full">
                            <div className="mb-6 border-l-2 border-green/20 pl-4">
                              <h3 className="text-xl lg:text-2xl font-serif text-green italic">{section.title}</h3>
                            </div>
                            {section.intro && (
                              <p className="mb-6 text-[15px] lg:text-[16px] text-black/60 font-medium leading-relaxed italic">
                                {renderTextWithBold(section.intro)}
                              </p>
                            )}
                            <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-4">
                              {section.items.map((item, i) => (
                                <li key={i} className="flex items-start gap-3 py-1">
                                  <CheckCircle2 className="w-5 h-5 text-green shrink-0 mt-0.5 opacity-80" />
                                  <span className="text-[15px] lg:text-[16px] text-black/70 font-medium leading-relaxed">
                                    {renderItemText(item)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Fallback for Why Choose Us if not in additionalSections (Speech Therapy Style) */}
                  {(approachItems || whyChooseItems) && (
                    <div className="pt-8 border-t border-green/10 flex flex-col space-y-10">
                      {approachItems && approachItems.length > 0 && (
                        <div>
                          <div className="mb-6 border-l-2 border-green/20 pl-4">
                            <h3 className="text-xl lg:text-2xl font-serif text-green italic">Our Approach</h3>
                          </div>
                          <ul className="space-y-4">
                            {approachItems.map((item, i) => (
                              <li key={i} className="flex items-start gap-3 py-1">
                                <CheckCircle2 className="w-5 h-5 text-green shrink-0 mt-0.5 opacity-80" />
                                <span className="text-[15px] lg:text-[16px] text-black/70 font-medium leading-relaxed">
                                  {renderItemText(item)}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {whyChooseItems && whyChooseItems.length > 0 && (() => {
                        const hasIntro = whyChooseItems[0]?.startsWith("At Divit MindSpace");
                        const intro = hasIntro ? whyChooseItems[0] : undefined;
                        const items = hasIntro ? whyChooseItems.slice(1) : whyChooseItems;
                        return (
                          <div>
                            <div className="mb-6 border-l-2 border-green/20 pl-4">
                              <h3 className="text-xl lg:text-2xl font-serif text-green italic">Why Families Choose Us</h3>
                            </div>
                            {intro && (
                              <p className="mb-6 text-[15px] lg:text-[16px] text-black/60 font-medium leading-relaxed italic">
                                {renderTextWithBold(intro)}
                              </p>
                            )}
                            <ul className="space-y-4">
                              {items.map((item, i) => (
                                <li key={i} className="flex items-start gap-3 py-1">
                                  <CheckCircle2 className="w-5 h-5 text-green shrink-0 mt-0.5 opacity-80" />
                                  <span className="text-[15px] lg:text-[16px] text-black/70 font-medium leading-relaxed">
                                    {renderItemText(item)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {/* Bottom Additional Sections */}
                  {service.additionalSections && service.additionalSections.filter(s => s.position === 'bottom').length > 0 && (
                    <div className="pt-8 border-t border-green/10 space-y-8">
                      {service.additionalSections.filter(s => s.position === 'bottom').map((section, idx) => {
                        const isGoal = section.title.toLowerCase() === "goal";
                        if (isGoal) {
                          return (
                            <div key={idx} className="w-full py-6 border-y border-green/10 my-4">
                              <p className="text-[15px] lg:text-[17px] text-black/70 font-medium leading-relaxed italic">
                                <span className="font-serif font-bold text-green not-italic text-lg lg:text-xl mr-3">Goal:</span>
                                {renderItemText(section.items[0])}
                              </p>
                            </div>
                          );
                        }
                        return (
                          <div key={idx} className="flex flex-col w-full">
                            <div className="mb-6 border-l-2 border-green/20 pl-4">
                              <h3 className="text-xl lg:text-2xl font-serif text-green italic">{section.title}</h3>
                            </div>
                            {section.intro && (
                              <p className="mb-6 text-[15px] lg:text-[16px] text-black/60 font-medium leading-relaxed italic">
                                {renderTextWithBold(section.intro)}
                              </p>
                            )}
                            <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-4">
                              {section.items.map((item, i) => (
                                <li key={i} className="flex items-start gap-3 py-1">
                                  <CheckCircle2 className="w-5 h-5 text-green shrink-0 mt-0.5 opacity-80" />
                                  <span className="text-[15px] lg:text-[16px] text-black/70 font-medium leading-relaxed">
                                    {renderItemText(item)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ) : null}

            {/* Rich Text Body */}
            {service.body && service.body.length > 0 && (
              <div className="mt-10 lg:mt-12 prose prose-green max-w-none prose-p:text-black/70 prose-p:font-medium prose-headings:font-serif prose-headings:text-green prose-li:text-black/70 prose-li:font-medium prose-strong:text-black prose-strong:font-bold">
                <PortableText
                  value={service.body}
                  components={portableTextComponents}
                />
              </div>
            )}
            </div>
          </div>
        </section>
      )}

      {/* Specialist Oversight */}
      <div className="pt-10 lg:pt-16">
        <ServiceExperts
          specialists={serviceSpecialists}
          specialistGroups={specialistGroups}
          onDemand={service.onDemand}
        />
      </div>

      {/* FAQ Section */}
      <ServiceFAQ faqs={service.faqs || []} />

      {/* Preparation Guide */}
      {howtoArticle && (
        <section className="py-5 lg:py-7 bg-white border-y border-green/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <Link
                href={`/howto/${howtoArticle.slug}`}
                className="group flex items-center justify-between gap-4 p-5 lg:p-6 rounded-2xl bg-[#FAF9F5] border border-green/10 hover:border-green/30 hover:shadow-lg transition-all"
              >
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-green/60 text-[10px] uppercase tracking-widest mb-1.5">
                    Preparation Guide
                  </div>
                  <div className="text-lg font-serif text-green group-hover:text-green/80 transition-colors mb-1">
                    {howtoArticle.title}
                  </div>
                  <p className="text-sm text-black/60 line-clamp-2">{howtoArticle.lead}</p>
                </div>
                <span className="text-green text-sm font-bold whitespace-nowrap">
                  Read guide →
                </span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Related Conditions */}
      {addressedConditions.length > 0 && (
        <section className="py-6 lg:py-8 bg-[#FAF9F5]">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2
                className="text-2xl lg:text-3xl font-serif text-green mb-5 text-center"
                style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
              >
                Conditions This Helps With
              </h2>
              <div className="flex flex-wrap justify-center gap-2.5">
                {addressedConditions.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/conditions/${c.slug}`}
                    className="px-4 py-1.5 rounded-full bg-white border border-green/10 text-sm font-semibold text-green hover:bg-green hover:text-white transition-all shadow-sm"
                  >
                    {c.name} →
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Location PIVOTS */}
      <section className="py-6 lg:py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2
              className="text-2xl lg:text-3xl font-serif text-green mb-5 text-center"
              style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
            >
              Available for families near
            </h2>
            <div className="flex flex-wrap justify-center gap-2.5">
              {LOCATION_PIVOTS.map((l) => (
                <Link
                  key={l.slug}
                  href={`/near-me/${l.slug}`}
                  className="px-4 py-1.5 rounded-full bg-[#FAF9F5] border border-black/5 text-sm font-semibold text-black/70 hover:bg-green hover:text-white hover:border-green transition-all shadow-sm"
                >
                  {l.name} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {related.length > 0 && (
        <section className="pt-6 pb-0 lg:pt-8 lg:pb-0 bg-cream">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2
                className="text-2xl lg:text-3xl font-serif text-green mb-5 text-center"
                style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
              >
                Related {categoryLabels[service.category] || "Services"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((r) => (
                  <Link
                    key={r._id}
                    href={`/services/${r.slug}`}
                    className="block p-5 bg-white rounded-2xl border border-green/10 hover:border-green/30 hover:shadow-md transition-all group"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-green group-hover:text-green/80 transition-colors mb-1">
                          {r.title}
                        </h3>
                        <p className="text-sm text-black/60 line-clamp-2">{r.description}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="pt-2 pb-2 lg:pt-4 lg:pb-4 bg-[#FAF9F5]">
        <div className="container mx-auto px-4">
          <InlineCtaBlock
            heading={service.ctaOverride?.title || "Not ready to book?"}
            subtext={service.ctaOverride?.description || "Message us on WhatsApp. Ask us anything, we're here to help."}
            whatsappMessage={`Interested in learning more about ${service.title}`}
          />
        </div>
      </section>
    </div>
  );
}
