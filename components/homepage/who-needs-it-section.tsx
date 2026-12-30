import { Users, School, Briefcase, Building } from "lucide-react";
import Link from "next/link";
import type { WhoNeedsItCard } from "@/lib/types";

// Default fallback items
const DEFAULT_ITEMS = [
    {
        id: "families",
        title: "Families",
        description: "Understand what's going on and learn how to help at home.",
        icon: "users" as const,
    },
    {
        id: "schools",
        title: "Schools",
        description: "Train your educators to create truly inclusive classrooms.",
        icon: "building" as const,
    },
    {
        id: "professionals",
        title: "Professionals",
        description: "Grow your expertise with certifications built for working therapists.",
        icon: "briefcase" as const,
    },
];

// Icon mapping
const iconMap = {
    users: Users,
    building: Building,
    briefcase: Briefcase,
    school: School,
};

// Each audience opens the page that fits it best
const CARD_LINKS: Record<string, string> = {
    families: "/services",
    schools: "/awareness-program",
    professionals: "/services?category=programs",
};

interface WhoNeedsItSectionProps {
    title?: string;
    items?: WhoNeedsItCard[];
}

export function WhoNeedsItSection({ title, items: sanityItems }: WhoNeedsItSectionProps) {
    // Use Sanity data with fallback to defaults
    const items = sanityItems?.length ? sanityItems.map((item, idx) => ({
        id: `item-${idx}`,
        title: item.title,
        description: item.description,
        icon: item.icon || "users",
    })) : DEFAULT_ITEMS;

    const sectionTitle = title || "Who we help";
    return (
        <section className="pt-10 pb-5 lg:pt-14 lg:pb-7 bg-[#FDFBF7]">
            <div className="container">
                {/* Bridge Text */}
                <div className="flex items-center gap-4 mb-6 lg:mb-8">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
                    <span className="text-black/60 text-[10px] font-bold uppercase tracking-widest text-center">
                        {sectionTitle}
                    </span>
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
                </div>

                {/* Slim cards: icon beside the text. One column up to tablet, three on desktop. */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 lg:gap-5">
                    {items.map((item) => {
                        const IconComponent = iconMap[item.icon as keyof typeof iconMap] || Users;
                        return (
                            <Link
                                href={CARD_LINKS[item.title.trim().toLowerCase()] ?? "/services"}
                                key={item.id}
                                className="group flex items-start gap-4 lg:gap-5 bg-white rounded-[1.5rem] lg:rounded-[2rem] p-4 lg:p-6 border border-black/5 hover:border-black/10 transition-all duration-500 hover:shadow-2xl hover:shadow-black/5"
                            >
                                <div className="shrink-0 h-10 w-10 lg:h-12 lg:w-12 rounded-xl lg:rounded-2xl flex items-center justify-center bg-[#E2E8E4] transition-all group-hover:scale-105">
                                    <IconComponent className="h-5 w-5 lg:h-6 lg:w-6 text-[#4A6B53]" />
                                </div>

                                <div className="min-w-0">
                                    {/* Title (Serif Italic - Unified), underlined so the card reads as a link on phones too */}
                                    <h3 className="text-lg lg:text-xl font-bold text-black mb-2 font-[family-name:var(--font-cormorant)] italic leading-tight underline decoration-1 decoration-[#4A6B53]/40 underline-offset-[5px] transition-colors duration-300 group-hover:decoration-[#4A6B53] group-active:decoration-[#4A6B53] group-focus-visible:decoration-[#4A6B53]">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-black/60 font-medium leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
