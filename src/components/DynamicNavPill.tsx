"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { APPLE_EASE, APPLE_SPRING, SITE_CONFIG, getWhatsAppUrl } from "@/config/site";

const NAV_ITEMS = [
  { id: "solucoes", label: "Soluções", href: "#solucoes" },
  { id: "projetos", label: "Projetos", href: "#projetos" },
  { id: "compromisso", label: "Compromisso", href: "#compromisso" },
] as const;

export function DynamicNavPill() {
  const [activeId, setActiveId] = useState<string>("solucoes");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionElements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const whatsappHref = getWhatsAppUrl(
    "Olá! Quero iniciar um projeto com a Masch Tech."
  );

  return (
    <header className="fixed inset-x-0 top-4 sm:top-5 z-50 flex justify-center px-4 pointer-events-none">
      <motion.nav
        aria-label="Navegação principal"
        initial={{ y: -24, opacity: 0, scale: 0.94 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: APPLE_EASE }}
        className={`pointer-events-auto w-full max-w-[680px] rounded-[28px] backdrop-blur-2xl bg-black/70 border border-white/10 transition-shadow duration-500 ${
          scrolled
            ? "shadow-[0_16px_48px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)]"
            : "shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.06)]"
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-3 py-2 sm:px-3.5 sm:py-2">
          <a
            href="#topo"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 pl-1 pr-2 py-0.5 rounded-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
          >
            <span className="relative h-7 w-7 rounded-full overflow-hidden ring-1 ring-white/15 bg-black shrink-0">
              <Image
                src="/masch-tech-logo.jpg"
                alt="Masch Tech"
                fill
                sizes="28px"
                priority
                className="object-cover scale-[1.18]"
              />
            </span>
            <span className="text-[14px] font-semibold tracking-[-0.02em] text-white">
              {SITE_CONFIG.name}
            </span>
            <span className="relative flex h-2 w-2 ml-0.5" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-65" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
            </span>
          </a>

          <div className="hidden md:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setActiveId(item.id)}
                  className={`relative px-3.5 py-1.5 text-[13px] font-medium rounded-full transition-colors duration-200 ${
                    isActive ? "text-white" : "text-[#A1A1A6] hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dynamic-nav-active"
                      transition={APPLE_SPRING}
                      className="absolute inset-0 rounded-full bg-white/[0.09] border border-white/[0.06]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <motion.a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              transition={APPLE_SPRING}
              className="inline-flex items-center justify-center rounded-full bg-white px-4 py-1.5 text-[13px] font-semibold tracking-[-0.01em] text-black shadow-[0_2px_10px_rgba(255,255,255,0.18)] hover:bg-[#F5F5F7] transition-colors"
            >
              Iniciar projeto
            </motion.a>

            <motion.button
              type="button"
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={mobileOpen}
              whileTap={{ scale: 0.92 }}
              transition={APPLE_SPRING}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.08] text-white hover:bg-white/[0.14] transition-colors"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </motion.button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.div
              key="mobile-island-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.34, ease: APPLE_EASE }}
              className="md:hidden overflow-hidden border-t border-white/[0.08]"
            >
              <div className="flex flex-col gap-1 p-2.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => {
                        setActiveId(item.id);
                        setMobileOpen(false);
                      }}
                      className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-[14px] font-medium transition-colors ${
                        isActive
                          ? "bg-white/[0.1] text-white"
                          : "text-[#A1A1A6] hover:bg-white/[0.05] hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                      )}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
