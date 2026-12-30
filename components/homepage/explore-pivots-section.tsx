import Link from "next/link";
import { Heart, MapPin, Navigation } from "lucide-react";
import { CONDITION_PIVOTS, LOCATION_PIVOTS } from "@/lib/seo-pivots";
import { ApproachesSection, CHIP, TEXT_LINK } from "@/components/homepage/approaches-section";

const MAPS_URL = "https://maps.google.com/?q=Aadeshwar+Chambers+Kasavanahalli+Bengaluru";

// Homepage-only wording for existing condition pages
const TILE_NAMES: Record<string, string> = {
  "stress-anxiety-depression": "Stress, Anxiety or Depression",
};

// The first three do not have their own pages yet, so they open the closest existing page.
const EXTRA_TILES = [
  { name: "Adult ADHD", href: "/conditions/adhd" },
  { name: "Adult Autism", href: "/conditions/autism" },
  { name: "OCD", href: "/services/counselling" },
  { name: "Emotional Dysregulation", href: "/conditions/emotional-dysregulation" },
];

// Areas without their own page yet open the main Areas We Serve page.
const EXTRA_AREAS = ["Haralur Road", "Carmelaram", "Varthur", "Electronic City", "Doddakannelli", "Kaikondrahalli", "Kudlu"];

// 3 teaser questions sampled from our condition-pivot FAQs — clicking any sends
// users to the /faq aggregator where they can see everything in one place.
const POPULAR_QUESTIONS = [
  {
    q: "Where is the best autism and ADHD assessment center near Sarjapur Road?",
    href: "/conditions/autism",
  },
  {
    q: "Is there a physiotherapy clinic near Kasavanahalli for pain management?",
    href: "/conditions/pain-management",
  },
  {
    q: "Where can adults find counseling for stress, anxiety, and depression in Bangalore?",
    href: "/conditions/stress-anxiety-depression",
  },
];

// Internal-linking surface on the homepage — the highest-authority page on the site.
// Boosts indexing of /conditions, /near-me, /specialists and their sub-routes.
export function ExplorePivotsSection() {
  // Top 6 conditions for the homepage grid (keeps it tight).
  const conditionTiles: { name: string; href: string }[] = [
    ...CONDITION_PIVOTS.slice(0, 6).map((c) => ({
      name: TILE_NAMES[c.slug] ?? c.name,
      href: `/conditions/${c.slug}`,
    })),
    ...EXTRA_TILES,
  ];

  // Surrounding areas served by our centre.
  const servedAreaSlugs = [
    "sarjapur-road",
    "hsr-layout",
    "bellandur",
    "koramangala",
    "whitefield",
  ];
  const servedAreas = servedAreaSlugs
    .map((slug) => LOCATION_PIVOTS.find((l) => l.slug === slug))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  return (
    <section className="py-5 lg:py-7 bg-[#FDFBF7]">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-6 lg:mb-8">
          <div className="text-black/60 text-[10px] font-bold tracking-widest uppercase mb-4">
            Find What You Need
          </div>
          <h2 className="text-3xl lg:text-[40px] lg:leading-[1.1] font-bold text-black mb-4 tracking-tight font-[family-name:var(--font-cormorant)] italic">
            Explore by Condition, Location, or Specialist
          </h2>
          <p className="text-sm lg:text-base text-black/60 font-medium max-w-[600px] mx-auto text-balance">
            Choose a condition, see the areas we serve, or meet our team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5 items-stretch">
          {/* Conditions block */}
          <div className="bg-white rounded-[1.5rem] lg:rounded-[2rem] border border-black/5 shadow-xl shadow-black/[0.02] p-6 lg:p-8 flex flex-col justify-between">
            <div className="flex flex-1 flex-col">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#7A9A7D]/10 flex items-center justify-center shrink-0">
                  <Heart className="w-5 h-5 text-[#7A9A7D]" />
                </div>
                <h3 className="text-xl lg:text-2xl font-serif italic text-black">
                  Browse by Condition
                </h3>
              </div>
              <ul className="grid flex-1 sm:auto-rows-fr grid-cols-2 gap-2 mb-5">
                {conditionTiles.map((c) => (
                  <li key={c.name}>
                    <Link
                      href={c.href}
                      className={CHIP}
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
              <Link
                href="/conditions"
                className={TEXT_LINK}
              >
                All conditions
              </Link>
              <Link
                href="/compare/stress-anxiety-or-depression"
                className={TEXT_LINK}
              >
                Compare Stress, Anxiety or Depression
              </Link>
            </div>
          </div>

          {/* Locations block */}
          <div className="bg-white rounded-[1.5rem] lg:rounded-[2rem] border border-black/5 shadow-xl shadow-black/[0.02] p-6 lg:p-8 flex flex-col justify-between">
            <div className="flex flex-1 flex-col">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#7A9A7D]/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#7A9A7D]" />
                </div>
                <h3 className="text-xl lg:text-2xl font-serif italic text-black leading-tight">
                  Our centre is in Sarjapur, Bangalore
                </h3>
              </div>

              <div className="flex items-center justify-between gap-3 sm:gap-4 mb-5">
                <p className="text-[13px] sm:text-sm text-black/60 leading-relaxed">We welcome families from all over Bangalore.</p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full border border-[#7A9A7D]/40 bg-white text-[13px] sm:text-sm font-semibold text-[#5F7F62] hover:bg-[#7A9A7D] hover:text-white hover:border-[#7A9A7D] transition-all"
                >
                  <Navigation className="w-4 h-4" /> Locate us
                </a>
              </div>

              {/* Areas We Serve */}
              <div className="mb-5 flex flex-1 flex-col">
                <div className="text-[10px] font-bold text-black/60 uppercase tracking-widest mb-2">
                  Areas &amp; Neighbourhoods We Serve
                </div>
                <div className="grid flex-1 auto-rows-fr grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-2">
                  {servedAreas.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/near-me/${area.slug}`}
                      className={CHIP}
                    >
                      {area.name}
                    </Link>
                  ))}
                  {EXTRA_AREAS.map((area) => (
                    <Link key={area} href="/near-me" className={CHIP}>
                      {area}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/near-me"
              className={`self-start ${TEXT_LINK}`}
            >
              All service areas &amp; directions
            </Link>
          </div>
        </div>


        <ApproachesSection />
      </div>
    </section>
  );
}
