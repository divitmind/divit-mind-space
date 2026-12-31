"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, ImageIcon, Megaphone, FileText, Heart, Users, GraduationCap, Brain, ChevronRight, BookOpen, Activity, MapPin, Stethoscope, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { WhatsAppConsultationLink } from "@/components/whatsapp-consultation-link";
import { cn } from "@/lib/utils";

const serviceGroups = [
  { label: "Assessment HUB", href: "/services?category=assessments", icon: FileText },
  { label: "Therapy", href: "/services?category=therapy", icon: Heart },
  { label: "Counselling", href: "/services?category=guidance", icon: Users },
  { label: "Programs", href: "/services?category=programs", icon: GraduationCap },
  { label: "Physiotherapy", href: "/services?category=physiotherapy", icon: Activity },
  { label: "Psychiatric Consultation", href: "/services/psychiatric-consultation", icon: Stethoscope },
];

const popularServices = [
  { label: "Speech Therapy",       href: "/services/speech-therapy" },
  { label: "Occupational Therapy", href: "/services/occupational-therapy" },
  { label: "Behavioral Therapy",   href: "/services/behavioral-therapy" },
  { label: "Cognitive Therapy",    href: "/services/cognitive-therapy" },
  { label: "Group Therapy",        href: "/services/group-therapy-sessions" },
  { label: "Assessments",          href: "/services/psychoeducational-assessments" },
];

const exploreLinks = [
  { label: "Our Specialists", href: "/about-us#specialists", icon: Stethoscope },
  { label: "Conditions We Support", href: "/conditions", icon: Heart },
  { label: "Areas We Serve", href: "/near-me", icon: MapPin },
  { label: "All FAQs", href: "/faq", icon: BookOpen },
  { label: "Glossary", href: "/glossary", icon: BookOpen },
  { label: "How-To Guides", href: "/howto", icon: BookOpen },
  { label: "Blogs", href: "/blogs", icon: BookOpen },
  { label: "Mind Gym", href: "/mind-gym", icon: Brain },
];

const mediaLinks = [
  { label: "News", href: "/news", icon: Megaphone },
  { label: "Gallery", href: "/gallery", icon: ImageIcon },
];

// Text greens: #4F6B52 is the brand green darkened so small text stays readable on cream.
const ROW = "flex min-h-[52px] w-full border border-transparent items-center justify-between rounded-2xl px-4 py-3 text-[17px] font-medium leading-snug text-black/80 transition-colors duration-150 active:bg-[#7A9A7D]/15 focus-visible:outline-2 focus-visible:outline-[#7A9A7D]";
const TRIGGER = cn(ROW, "hover:no-underline aria-expanded:text-[#4F6B52] **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-[#4F6B52]");
const PANEL = "px-1 pt-1 pb-3 [&_a]:no-underline";

// Opening one section closes the other, so wait for that to finish, then keep the opened section in view.
const SECTION_ANIMATION_MS = 220;

export function MobileNav({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const close = () => setOpen(false);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  // Hold the page still behind the menu. Set on <html> only: the dialog's own modal mode also changes
  // inherited styles on <body>, which restyles the whole page and froze slower phones on open and close.
  React.useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const { overflow, paddingRight } = root.style;
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (scrollbar > 0) root.style.paddingRight = `${scrollbar}px`;
    return () => {
      root.style.overflow = overflow;
      root.style.paddingRight = paddingRight;
    };
  }, [open]);

  // Tab stays inside the open menu.
  const keepFocusInside = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return;
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey ? document.activeElement === first || document.activeElement === e.currentTarget : document.activeElement === last) {
      e.preventDefault();
      (e.shiftKey ? last : first)?.focus();
    }
  };

  const handleHomeClick = () => {
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    close();
  };

  const keepSectionInView = (value: string) => {
    clearTimeout(timer.current);
    if (!value) return;
    timer.current = setTimeout(() => {
      const box = scrollRef.current;
      const section = box?.querySelector<HTMLElement>(`[data-section="${value}"]`);
      if (!box || !section) return;
      const b = box.getBoundingClientRect();
      const s = section.getBoundingClientRect();
      if (s.top >= b.top && s.bottom <= b.bottom) return;
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      box.scrollTo({ top: box.scrollTop + s.top - b.top - 8, behavior: calm ? "auto" : "smooth" });
    }, SECTION_ANIMATION_MS);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen} modal={false}>
      {open &&
        createPortal(
          // Dims the page beside the panel on tablets. On phones the panel covers the whole screen.
          <div aria-hidden className="fixed inset-0 z-[110] hidden bg-black/25 animate-in fade-in-0 duration-300 sm:block" />,
          document.body,
        )}
      <SheetTrigger asChild>
        {/* The ::after area keeps a full thumb-sized target when the button gets smaller on scroll. */}
        <Button variant="ghost" size="icon" className={cn("relative xl:hidden text-black/60 hover:bg-green/5 transition-all duration-300 rounded-full border border-black/5 after:absolute after:-inset-1.5 after:content-['']", compact ? "h-9 w-9" : "h-12 w-12")}>
          <Menu className="h-6 w-6" />
          <span className="sr-only">Open menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        aria-modal="true"
        aria-describedby={undefined}
        onKeyDown={keepFocusInside}
        // Above the announcement strip, which would otherwise cover the logo and the close button.
        className="z-[120] gap-0 bg-[#FDFBF7] p-0 data-[side=right]:w-full data-[side=right]:border-s-0 data-[side=right]:sm:max-w-[400px] transition-none will-change-transform data-open:duration-300 data-closed:duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
        // Slide the full width of the panel, without fading.
        style={{ "--tw-enter-translate-x": "100%", "--tw-exit-translate-x": "100%", "--tw-enter-opacity": "1", "--tw-exit-opacity": "1" } as React.CSSProperties}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-black/5 px-4 py-2 pt-[max(0.5rem,env(safe-area-inset-top))]">
          <Link href="/" onClick={handleHomeClick} aria-label="Divit MindSpace home" className="relative block size-12">
            <Image src="/divit-mindspace-logo.png" alt="" fill sizes="48px" className="object-contain" />
          </Link>
          <SheetTitle className="sr-only">Divit MindSpace Menu</SheetTitle>
          <SheetClose className="flex size-12 items-center justify-center rounded-full border border-black/10 text-black/70 transition-colors active:bg-[#7A9A7D]/15 focus-visible:outline-2 focus-visible:outline-[#7A9A7D]">
            <X className="size-6" />
            <span className="sr-only">Close menu</span>
          </SheetClose>
        </div>

        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3">
          <Accordion type="single" collapsible onValueChange={keepSectionInView}>
            <MobileNavItem href="/" label="Home" pathname={pathname} onClick={handleHomeClick} />

            <AccordionItem value="services" data-section="services" className="border-none">
              <AccordionTrigger className={TRIGGER}>Services</AccordionTrigger>
              <AccordionContent className={PANEL}>
                <div className="grid grid-cols-2 gap-2.5">
                  {serviceGroups.map((group) => (
                    <Link
                      key={group.label}
                      href={group.href}
                      onClick={close}
                      className="flex min-h-[88px] flex-col justify-between gap-2 rounded-2xl border border-black/5 bg-white p-3.5 transition-colors active:bg-[#7A9A7D]/15"
                    >
                      <group.icon className="size-5 text-[#7A9A7D]" />
                      <span className="text-[15px] font-medium leading-snug text-black/80">{group.label}</span>
                    </Link>
                  ))}
                </div>

                <p className="px-1 pt-5 pb-2.5 text-[13px] font-semibold text-black/60">Popular Services</p>
                <div className="flex flex-wrap gap-2">
                  {popularServices.map((service) => (
                    <Link
                      key={service.label}
                      href={service.href}
                      onClick={close}
                      className="inline-flex min-h-11 items-center rounded-full border border-[#7A9A7D]/30 bg-[#7A9A7D]/10 px-4 text-[14px] font-medium text-[#4F6B52] transition-colors active:bg-[#7A9A7D]/25"
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>

                <Link
                  href="/services"
                  onClick={close}
                  className="mt-4 flex min-h-12 items-center justify-center rounded-full border border-[#7A9A7D]/50 text-[15px] font-semibold text-[#4F6B52] transition-colors active:bg-[#7A9A7D]/15"
                >
                  Explore All Services
                </Link>
              </AccordionContent>
            </AccordionItem>

            <MobileNavItem href="/about-us" label="About Us" pathname={pathname} onClick={close} />
            <MobileNavItem href="/awareness-program" label="Workshops" pathname={pathname} onClick={close} />

            <AccordionItem value="resources" data-section="resources" className="border-none">
              <AccordionTrigger className={TRIGGER}>Explore</AccordionTrigger>
              <AccordionContent className={PANEL}>
                <LinkList links={exploreLinks} pathname={pathname} onClick={close} />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="media" data-section="media" className="border-none">
              <AccordionTrigger className={TRIGGER}>Media</AccordionTrigger>
              <AccordionContent className={PANEL}>
                <LinkList links={mediaLinks} pathname={pathname} onClick={close} />
              </AccordionContent>
            </AccordionItem>

            <MobileNavItem href="/contact-us" label="Contact Us" pathname={pathname} onClick={close} />
            <MobileNavItem href="/careers" label="Careers" pathname={pathname} onClick={close} />
          </Accordion>

          <div className="space-y-1 px-4 pt-5 pb-2 text-center text-[13px] leading-relaxed text-black/60">
            <p className="font-medium">Bangalore&apos;s Leading Center for All Ages</p>
            <p>Mental Health • Neurodevelopment • Physiotherapy</p>
          </div>
        </div>

        {/* Always visible, so help is one tap away however far the menu is scrolled. */}
        <div className="shrink-0 border-t border-black/5 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <WhatsAppConsultationLink className="w-full dm-pill-button dm-pill-button-primary">
            Chat with Us
          </WhatsAppConsultationLink>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function MobileNavItem({ href, label, pathname, onClick }: { href: string; label: string; pathname: string; onClick: () => void }) {
  const current = pathname === href;
  return (
    <Link href={href} onClick={onClick} aria-current={current ? "page" : undefined} className={cn(ROW, current && "bg-[#7A9A7D]/10 text-[#4F6B52]")}>
      {label}
    </Link>
  );
}

function LinkList({ links, pathname, onClick }: { links: typeof exploreLinks; pathname: string; onClick: () => void }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-black/5 bg-white">
      {links.map(({ href, label, icon: Icon }) => {
        const current = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            onClick={onClick}
            aria-current={current ? "page" : undefined}
            className={cn("flex min-h-[50px] items-center gap-3.5 border-b border-black/5 px-4 text-[16px] font-medium text-black/75 transition-colors last:border-b-0 active:bg-[#7A9A7D]/15", current && "bg-[#7A9A7D]/10 text-[#4F6B52]")}
          >
            <Icon className="size-[18px] shrink-0 text-[#7A9A7D]" />
            <span className="flex-1">{label}</span>
            <ChevronRight className="size-4 shrink-0 text-black/30" />
          </Link>
        );
      })}
    </div>
  );
}
