import type { SiteSettings } from "@/lib/types";

const DEFAULT_PLACES = ["TISB", "Jyoti Nivas College", "Leading Pre-Schools", "Community Centers"];

interface TrustStripProps {
  siteSettings?: SiteSettings | null;
}

export function TrustStrip({ siteSettings }: TrustStripProps) {
  const places = siteSettings?.homepage?.rollingSchools?.length
    ? siteSettings.homepage.rollingSchools
    : DEFAULT_PLACES;

  // Rendered twice for a seamless loop; the copy is hidden from screen readers.
  const renderPlaces = (isCopy: boolean) => (
    <ul
      aria-hidden={isCopy || undefined}
      className="flex shrink-0 min-w-full items-center justify-around animate-marquee [--duration:30s] [--gap:0px] group-hover:[animation-play-state:paused]"
    >
      {places.map((place) => (
        <li key={place} className="flex items-center whitespace-nowrap">
          <span className="px-6 lg:px-8 text-[13px] font-bold text-black/60 tracking-wider uppercase">{place}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#7A9A7D] opacity-60" />
        </li>
      ))}
    </ul>
  );

  return (
    <section className="bg-white border-y border-black/5 py-5 overflow-hidden">
      <div className="container">
        <div className="flex flex-col lg:flex-row items-center gap-3 lg:gap-10">
          <p className="shrink-0 text-[10px] font-bold text-black/60 uppercase tracking-widest">
            Conducting awareness programs at
          </p>
          <div className="group flex flex-1 w-full overflow-hidden lg:[mask-image:linear-gradient(to_right,transparent,white_8%,white_92%,transparent)] [mask-image:linear-gradient(to_right,transparent,white_12%,white_88%,transparent)]">
            {renderPlaces(false)}
            {renderPlaces(true)}
          </div>
        </div>
      </div>
    </section>
  );
}
