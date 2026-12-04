"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Code2, Headphones } from "lucide-react";
import { APPLE_EASE, APPLE_SPRING, SITE_CONFIG, getWhatsAppUrl } from "@/config/site";

const COMMITMENTS = [
  {
    icon: Clock,
    title: "Prazo é contrato",
    description:
      "Data combinada no início, cronograma transparente e entrega pontual sem surpresas.",
  },
  {
    icon: Code2,
    title: "Código sob medida",
    description:
      "Arquitetura limpa e exclusiva pensada para a sua operação — zero templates engessados.",
  },
  {
    icon: Headphones,
    title: "Acompanhamento de perto",
    description:
      "Depois de ir ao ar, seguimos ao seu lado com suporte rápido no WhatsApp e evolução contínua.",
  },
] as const;

export function ClosingAndFooter() {
  return (
    <>
      <section
        id="compromisso"
        className="relative bg-[#0B0B0D] text-white py-24 sm:py-32 border-t border-white/[0.08]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: APPLE_EASE }}
            className="max-w-2xl"
          >
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#10B981]">
              Compromisso Masch Tech
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.04em] leading-[1.06] text-white">
              Menos promessa. Mais execução de ponta a ponta.
            </h2>
          </motion.div>

          <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
            {COMMITMENTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.08,
                    ease: APPLE_EASE,
                  }}
                  className="rounded-[28px] bg-[#161618] p-7 hairline-dark"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#10B981]/12 text-[#10B981] border border-[#10B981]/20">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-[20px] font-semibold tracking-[-0.025em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#86868B]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative bg-black text-white py-28 sm:py-36 lg:py-44 border-t border-white/[0.08] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_50%_45%_at_50%_0%,rgba(16,185,129,0.1),transparent_72%)]"
        />

        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: APPLE_EASE }}
          >
            <h2 className="text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.04em] leading-[1.04] text-white">
              Pronto para tirar seu projeto do papel?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[17px] sm:text-[19px] leading-relaxed text-[#86868B]">
              Fale direto com a Masch Tech no WhatsApp. Entendemos o seu negócio
              e desenhamos um plano claro com prazo fechado.
            </p>

            <div className="mt-10 flex justify-center">
              <motion.a
                href={getWhatsAppUrl(
                  "Olá! Estou pronto para tirar meu projeto do papel com a Masch Tech."
                )}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.035 }}
                whileTap={{ scale: 0.95 }}
                transition={APPLE_SPRING}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#10B981] px-8 py-4 sm:px-10 sm:py-4.5 text-[16px] sm:text-[17px] font-semibold tracking-[-0.015em] text-[#03140D] shadow-[0_12px_40px_rgba(16,185,129,0.3)] hover:bg-[#14C98E] transition-colors"
              >
                <span>Conversar no WhatsApp</span>
                <ArrowUpRight className="h-5 w-5 stroke-[2.3]" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="bg-black text-[#86868B] border-t border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-9 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="relative h-7 w-7 rounded-full overflow-hidden ring-1 ring-white/15 bg-black shrink-0">
              <Image
                src="/masch-tech-logo.jpg"
                alt="Masch Tech"
                fill
                sizes="28px"
                className="object-cover scale-[1.18]"
              />
            </span>
            <span className="text-[13px] font-medium text-white">
              {SITE_CONFIG.name}
            </span>
            <span className="text-[12px] text-[#6E6E73]">
              © 2026 · Todos os direitos reservados
            </span>
          </div>

          <nav
            aria-label="Links institucionais"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px]"
          >
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram {SITE_CONFIG.instagramHandle}
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="hover:text-white transition-colors"
            >
              {SITE_CONFIG.email}
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
