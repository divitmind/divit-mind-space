import Link from "next/link";
import { FileText, Heart, Users, GraduationCap, Compass, ClipboardList, Activity, Stethoscope } from "lucide-react";
import type { ServiceCategoryCard } from "@/lib/types";

// Default fallback services
const DEFAULT_SERVICES = [
    {
        id: "assessments",
        label: "Assessment HUB",
        icon: "clipboard" as const,
        outcome: "Stop guessing. Get answers and a clear path forward",
        route: "/services?category=assessments",
    },
    {
        id: "therapy",
        label: "Therapy",
        icon: "heart" as const,
        outcome: "See real progress in confidence and daily life",
        route: "/services?category=therapy",
    },
    {
        id: "parent-guidance",
        label: "Counselling",
        icon: "compass" as const,
        outcome: "Support that helps you, your child or your family move forward",
        route: "/services?category=guidance",
    },
    {
        id: "physiotherapy",
        label: "Physiotherapy",
        icon: "activity" as const,
        outcome: "Expert care for movement, strength and recovery",
        route: "/services?category=physiotherapy",
    },
    {
        id: "learning",
        label: "Programs",
        icon: "graduation" as const,
        outcome: "Learn in ways that actually click",
        route: "/services?category=programs",
    },
    {
        id: "psychiatric-consultation",
        label: "Psychiatric Consultation",
        icon: "stethoscope" as const,
        outcome: "Understand what you’re feeling and get a clear plan of care",
        route: "/services/psychiatric-consultation",
    },
];

// Icon mapping
const iconMap = {
    clipboard: ClipboardList,
    heart: Heart,
    compass: Compass,
    graduation: GraduationCap,
    users: Users,
    filetext: FileText,
    activity: Activity,
    stethoscope: Stethoscope,
};

// Soft icon colour per service. Physiotherapy is checked before Therapy because its name contains "therapy".
const ICON_THEMES = [
    { match: /assess/i, bg: "bg-[#E2E8E4]", underline: "decoration-[#4A6B53]/40 group-hover:decoration-[#4A6B53] group-active:decoration-[#4A6B53] group-focus-visible:decoration-[#4A6B53]", text: "text-[#4A6B53]" },
    { match: /physio/i, bg: "bg-[#E3EBF2]", underline: "decoration-[#4D657A]/40 group-hover:decoration-[#4D657A] group-active:decoration-[#4D657A] group-focus-visible:decoration-[#4D657A]", text: "text-[#4D657A]" },
    { match: /psychiatr/i, bg: "bg-[#F3E3E1]", underline: "decoration-[#80504A]/40 group-hover:decoration-[#80504A] group-active:decoration-[#80504A] group-focus-visible:decoration-[#80504A]", text: "text-[#80504A]" },
    { match: /counsel|guidance/i, bg: "bg-[#FDF4E3]", underline: "decoration-[#7A612E]/40 group-hover:decoration-[#7A612E] group-active:decoration-[#7A612E] group-focus-visible:decoration-[#7A612E]", text: "text-[#7A612E]" },
    { match: /program|learning/i, bg: "bg-[#F7E9D7]", underline: "decoration-[#805B35]/40 group-hover:decoration-[#805B35] group-active:decoration-[#805B35] group-focus-visible:decoration-[#805B35]", text: "text-[#805B35]" },
    { match: /therapy/i, bg: "bg-[#E9E4ED]", underline: "decoration-[#5C4D6B]/40 group-hover:decoration-[#5C4D6B] group-active:decoration-[#5C4D6B] group-focus-visible:decoration-[#5C4D6B]", text: "text-[#5C4D6B]" },
];

function getIconTheme(label: string) {
    return ICON_THEMES.find((theme) => theme.match.test(label)) ?? ICON_THEMES[0];
}

interface ServicesSectionProps {
    serviceCategories?: ServiceCategoryCard[];
}

export function ServicesSection({ serviceCategories }: ServicesSectionProps) {
    // Use Sanity data with fallback to defaults, ensuring Assessment HUB spelling
    // and Psychiatric Consultation tile presence without duplication.
    const rawServices = serviceCategories?.length
        ? serviceCategories.map((cat, idx) => ({
              id: `cat-${idx}`,
              label:
                  /^assessments? hub$/i.test(cat.title.trim())
                      ? "Assessment HUB"
                      : cat.title,
              icon: cat.icon || "clipboard",
              outcome: cat.outcome,
              route: cat.href,
          }))
        : DEFAULT_SERVICES;

    const hasPsychiatricConsultation = rawServices.some(
        (s) =>
            s.route === "/services/psychiatric-consultation" ||
            s.label.trim().toLowerCase() === "psychiatric consultation"
    );

    const services = hasPsychiatricConsultation
        ? rawServices
        : [
              ...rawServices,
              {
                  id: "psychiatric-consultation",
                  label: "Psychiatric Consultation",
                  icon: "stethoscope" as const,
                  outcome: "Understand what you’re feeling and get a clear plan of care",
                  route: "/services/psychiatric-consultation",
              },
          ];

    return (
        <section className="py-10 lg:py-14 bg-[#FDFBF7]">
            <div className="container">

                {/* Bridge Text */}
                <div className="flex items-center gap-4 mb-6 lg:mb-8">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
                    <span className="text-black/60 text-[10px] font-bold uppercase tracking-widest">
                        How can we help?
                    </span>
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
                </div>

                {/* Services Grid - Balanced across Mobile (2 cols), Tablet (3 cols), and Desktop (6 cols) */}
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 lg:gap-4 xl:gap-5">
                    {services.map((service) => {
                        const IconComponent = iconMap[service.icon as keyof typeof iconMap] || FileText;
                        const theme = getIconTheme(service.label);
                        return (
                            <Link
                                key={service.id}
                                href={service.route}
                                className="group relative flex flex-col p-4 lg:p-6 xl:p-5 rounded-[1.5rem] lg:rounded-[2rem] border border-black/5 transition-all duration-500 bg-white hover:shadow-2xl hover:shadow-black/5 hover:border-black/10"
                            >
                                {/* Icon */}
                                <div className={`w-10 h-10 lg:w-12 lg:h-12 rounded-xl lg:rounded-2xl flex items-center justify-center mb-4 lg:mb-6 transition-all group-hover:scale-105 ${theme.bg}`}>
                                    <IconComponent className={`h-5 w-5 lg:h-6 lg:w-6 ${theme.text}`} />
                                </div>

                                {/* Title (Serif Italic - Unified), underlined so the card reads as a link on phones too */}
                                <h3 className={`text-lg lg:text-xl font-bold text-black mb-2 lg:mb-3 font-[family-name:var(--font-cormorant)] italic leading-tight underline decoration-1 underline-offset-[5px] transition-colors duration-300 ${theme.underline}`}>
                                    {service.label}
                                </h3>

                                {/* Description (Outcome - Unified Sans) */}
                                <p className="text-sm text-black/60 font-medium leading-relaxed">
                                    {service.outcome}
                                </p>
                            </Link>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
