"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MainNav } from "@/components/main-nav";
import { MobileNav } from "@/components/mobile-nav";
import { Users } from "lucide-react";
import { cn } from "@/lib/utils";

export function SiteHeader() {
    const pathname = usePathname();
    const [compact, setCompact] = useState(false);

    // Slimmer bar once the page is scrolled past the announcement strip.
    useEffect(() => {
        const onScroll = () => setCompact(window.scrollY > 40);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleSpecialistsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (pathname === "/about-us") {
            e.preventDefault();
            const element = document.getElementById("specialists");
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (pathname === "/") {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        // The outer height never changes, so the page does not jump when the bar inside gets slimmer.
        // Bars that stick under the header use its compact height: top-12 on phones, md:top-[52px] above.
        <header className="sticky top-0 z-50 w-full h-[57px] md:h-[65px] pointer-events-none">
          <div className={cn("pointer-events-auto backdrop-blur-2xl border-b border-black/5 transition-[background-color,box-shadow] duration-300", compact ? "bg-[#FDFBF7]/95 md:bg-white/95 shadow-md shadow-black/5" : "bg-[#FDFBF7]/95 md:bg-white/80")}>
            <div className={cn("container mx-auto px-4 md:px-6 lg:px-8 flex items-center justify-between transition-[height] duration-300 ease-out", compact ? "h-[47px] md:h-[51px]" : "h-14 md:h-16")}>
                <Link href="/" onClick={handleLogoClick} className="flex items-center gap-3 transition-all hover:opacity-80 active:scale-95 group">
                    <div className={cn("relative transition-all duration-300 ease-out group-hover:rotate-6", compact ? "size-8 md:size-9 lg:size-10" : "size-10 lg:size-12")}>
                        <Image
                            src="/divit-mindspace-logo.png"
                            alt="Divit MindSpace Logo"
                            fill
                            className="object-contain"
                        />
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden xl:block">
                    <MainNav />
                </div>

                <div className="flex items-center gap-4">
                    {/* Unified CTA - premium outline button */}
                    <Link
                        href="/about-us#specialists"
                        onClick={handleSpecialistsClick}
                        className={cn("inline-flex items-center justify-center md:gap-2 rounded-full border-2 border-[#7A9A7D] md:px-6 md:text-[10px] font-medium md:font-bold tracking-wide md:tracking-[0.15em] text-[#7A9A7D] shadow-md shadow-[#7A9A7D]/10 hover:bg-[#7A9A7D] hover:text-white hover:shadow-lg hover:shadow-[#7A9A7D]/20 transition-all duration-300 group active:scale-95", compact ? "h-7 px-3 text-[11px] md:h-9" : "h-8 px-4 text-xs md:h-11")}
                    >
                        <Users className="hidden xl:block w-4 h-4 group-hover:scale-110 transition-transform" />
                        <span className="hidden xl:inline uppercase">Meet Our Specialists</span>
                        <span className="xl:hidden">Get Help</span>
                    </Link>

                    <div className="xl:hidden">
                        <MobileNav compact={compact} />
                    </div>
                </div>
            </div>
          </div>
        </header>
    );
}
