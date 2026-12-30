"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { WhatsAppConsultationLink } from "@/components/whatsapp-consultation-link";
import { TEXT_LINK } from "@/components/homepage/approaches-section";
import type { FAQ } from "@/lib/types";

interface HomeFaqSectionProps {
  faqs: FAQ[];
  title?: string;
}

const LINK = "font-semibold text-[#5F7F62] underline underline-offset-2 hover:text-black transition-colors";
const PHONE = "+91 99016 66139";

// Turns "WhatsApp us" (with or without the number) and the phone number into links.
function AnswerText({ text }: { text: string }) {
  return text.split(/(WhatsApp us(?: at \+91 99016 66139)?|\+91 99016 66139)/g).map((part, i) => {
    if (part.startsWith("WhatsApp us")) {
      return (
        <WhatsAppConsultationLink key={i} className={cn("inline", LINK)}>
          {part.endsWith(PHONE) ? (
            <>
              {part.slice(0, -PHONE.length)}
              <span className="whitespace-nowrap">{PHONE}</span>
            </>
          ) : (
            part
          )}
        </WhatsAppConsultationLink>
      );
    }
    if (part === PHONE) {
      return (
        <a key={i} href="tel:+919901666139" className={cn("whitespace-nowrap", LINK)}>
          {part}
        </a>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

// Homepage-only FAQ. About Us and Careers keep using faq-section.tsx.
export function HomeFaqSection({ faqs, title = "Frequently Asked Questions" }: HomeFaqSectionProps) {
  const [openId, setOpenId] = useState<number | null>(null);
  // Two separate columns, so opening an answer only moves the questions below it.
  const half = Math.ceil(faqs.length / 2);
  const columns = [faqs.slice(0, half), faqs.slice(half)];

  return (
    <section className="py-5 lg:py-7 bg-[#FDFBF7]">
      <div className="container">
        <h2 className="text-center mb-6 lg:mb-8 text-3xl lg:text-[40px] lg:leading-[1.1] font-bold text-black tracking-tight font-[family-name:var(--font-cormorant)] italic">
          {title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-2.5 md:gap-4">
          {columns.map((column, columnIndex) => (
            <div key={columnIndex} className="space-y-2.5 md:space-y-3">
              {column.map((faq, i) => {
                const index = columnIndex * half + i;
                const isOpen = openId === index;
                return (
                  <div
                    key={faq.question}
                    className={cn(
                      "group bg-white rounded-[1.25rem] border transition-all duration-500 overflow-hidden",
                      isOpen
                        ? "border-black/10 shadow-xl shadow-black/5"
                        : "border-black/[0.08] hover:border-[#4A6B53]/40"
                    )}
                  >
                    <h3>
                      <button
                        type="button"
                        id={`home-faq-q-${index}`}
                        aria-expanded={isOpen}
                        aria-controls={`home-faq-a-${index}`}
                        onClick={() => setOpenId(isOpen ? null : index)}
                        className="w-full md:min-h-[76px] px-[18px] py-3.5 md:px-6 flex items-center justify-between gap-4 text-left cursor-pointer rounded-[1.25rem] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#7A9A7D]"
                      >
                        <span
                          className={cn(
                            "text-lg font-bold transition-colors duration-300 font-[family-name:var(--font-cormorant)] italic leading-tight",
                            isOpen ? "text-black" : "text-black/85"
                          )}
                        >
                          {faq.question}
                        </span>
                        <span
                          className={cn(
                            "h-8 w-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300",
                            isOpen ? "bg-[#7A9A7D] text-white" : "bg-black/5 text-black group-hover:bg-[#7A9A7D] group-hover:text-white"
                          )}
                        >
                          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`home-faq-a-${index}`}
                          role="region"
                          aria-labelledby={`home-faq-q-${index}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <p className="px-[18px] pb-5 md:px-6 md:pb-6 text-black/60 font-medium leading-relaxed">
                            <AnswerText text={faq.answer} />
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-6 text-center md:text-right">
          <Link href="/faq" className={cn("inline-block", TEXT_LINK)}>
            View all FAQs
          </Link>
        </div>
      </div>
    </section>
  );
}
