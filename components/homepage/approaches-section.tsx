import Link from "next/link";
import { Stethoscope } from "lucide-react";

const APPROACHES = [
  { name: "Speech Therapy", line: "Clearer speech and more confident communication.", slug: "speech-therapy" },
  { name: "Occupational Therapy", line: "Motor skills, sensory regulation and daily independence.", slug: "occupational-therapy" },
  { name: "Behavioural Therapy", line: "Meaningful skills and better emotional regulation.", slug: "behavioral-therapy" },
  { name: "Cognitive Therapy", line: "Understand thoughts and feelings, and manage daily challenges.", slug: "cognitive-therapy" },
  { name: "Play Therapy", line: "A safe way for children to express emotions through play.", slug: "play-therapy" },
  { name: "Sensory Integration", line: "Respond better to sounds, textures and movement.", slug: "sensory-integration-program" },
  { name: "Group Therapy", line: "Social and communication skills through guided peer connection.", slug: "group-therapy-sessions" },
  { name: "Counselling", line: "A supportive space for children, teens, adults and parents.", slug: "counselling" },
  { name: "Psychiatric Consultation", line: "Clinical evaluation and individual guidance for every age.", slug: "psychiatric-consultation" },
  { name: "Special Education", line: "Academic skills, built at the learner’s own pace.", slug: "special-education--remedial-sessions" },
];

// Shared look for every tappable chip and text link in the "Find what you need" section.
export const CHIP =
  "flex h-full items-center rounded-2xl border border-[#4A6B53]/15 bg-[#F1F5F0] px-4 py-3 text-sm font-semibold leading-snug text-black/80 transition-colors hover:border-[#4A6B53]/40 hover:bg-[#E2E8E4] hover:text-[#4A6B53] active:border-[#4A6B53]/40 active:bg-[#E2E8E4] active:text-[#4A6B53]";
export const TEXT_LINK =
  "py-1 text-sm font-semibold text-[#4A6B53] underline decoration-1 decoration-[#4A6B53]/40 underline-offset-4 transition-colors hover:decoration-[#4A6B53] active:decoration-[#4A6B53]";

/** Approaches and therapies, with the link to our specialists beside the heading. */
export function ApproachesSection() {
  return (
    <div className="mt-4 lg:mt-5 bg-white rounded-[1.5rem] lg:rounded-[2rem] border border-black/5 shadow-xl shadow-black/[0.02] p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#7A9A7D]/10 flex items-center justify-center shrink-0">
            <Stethoscope className="w-5 h-5 text-[#7A9A7D]" />
          </div>
          <h3 className="text-xl lg:text-2xl font-serif italic text-black">Approaches and Therapies</h3>
        </div>
        <Link href="/about-us#specialists" className={TEXT_LINK}>
          Meet our specialists
        </Link>
      </div>
      <ul className="grid grid-cols-2 xl:grid-cols-5 gap-2">
        {APPROACHES.map((a) => (
          <li key={a.slug}>
            <Link href={`/services/${a.slug}`} className={CHIP}>
              <span>
                <span className="block">{a.name}</span>
                <span className="hidden sm:block mt-0.5 text-xs font-normal text-black/60">{a.line}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
