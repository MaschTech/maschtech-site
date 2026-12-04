"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  CalendarCheck2,
  Check,
  ChevronRight,
  Clock3,
  Gauge,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  APPLE_EASE,
  APPLE_SPRING,
  getWhatsAppUrl,
} from "@/config/site";

type StageTab = "agendamento" | "performance" | "operacao";

const HEADLINE_LINES = [
  "Sistemas sob medida.",
  "Entregues no prazo.",
  "Acompanhados de perto.",
] as const;

const STAGE_TABS: { id: StageTab; label: string }[] = [
  { id: "agendamento", label: "Agendamento" },
  { id: "performance", label: "Performance Web" },
  { id: "operacao", label: "Pós-Venda Ativo" },
];

const DEMO_SLOTS = [
  { time: "14:00", specialist: "Lucas G.", service: "Corte + Barba", duration: "45 min" },
  { time: "15:30", specialist: "Rafael M.", service: "Acabamento", duration: "30 min" },
  { time: "17:00", specialist: "Lucas G.", service: "Combo Completo", duration: "60 min" },
] as const;

export function HeroSection() {
  const stageContainerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<StageTab>("agendamento");
  const [selectedSlot, setSelectedSlot] = useState<number>(0);
  const [confirmedSlot, setConfirmedSlot] = useState<number | null>(null);
  const [networkProfile, setNetworkProfile] = useState<"4g" | "fibra">("4g");

  const { scrollYProgress } = useScroll({
    target: stageContainerRef,
    offset: ["start end", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    mass: 0.5,
  });

  const stageScale = useTransform(smoothProgress, [0, 1], [0.92, 1]);
  const stageRotateX = useTransform(smoothProgress, [0, 1], [7, 0]);
  const stageY = useTransform(smoothProgress, [0, 1], [28, 0]);
  const stageOpacity = useTransform(smoothProgress, [0, 0.35, 1], [0.82, 0.95, 1]);

  const activeSlot = DEMO_SLOTS[selectedSlot];

  return (
    <section
      id="topo"
      className="relative bg-black text-white pt-32 sm:pt-40 lg:pt-44 pb-20 sm:pb-28 lg:pb-36 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(ellipse_58%_44%_at_50%_-6%,rgba(16,185,129,0.11),rgba(255,255,255,0.035)_42%,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: APPLE_EASE }}
            className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] px-3.5 py-1.5 hairline-dark mb-7 sm:mb-9"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            <span className="text-[12px] font-medium tracking-[0.02em] text-[#D1D1D6]">
              Engenharia web de precisão para operações reais
            </span>
          </motion.div>

          <h1 className="text-[2.6rem] sm:text-6xl lg:text-[4.75rem] font-semibold tracking-[-0.04em] leading-[1.04] text-white">
            {HEADLINE_LINES.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${
                    index === 2
                      ? "bg-gradient-to-b from-white via-white to-[#A1A1A6] bg-clip-text text-transparent"
                      : "text-white"
                  }`}
                  initial={{ y: "108%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.1 + index * 0.11,
                    ease: APPLE_EASE,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.44, ease: APPLE_EASE }}
            className="mx-auto mt-6 sm:mt-8 max-w-2xl text-[17px] sm:text-[20px] leading-[1.5] tracking-[-0.015em] text-[#86868B] font-normal"
          >
            Criamos sites ultrarrápidos e sistemas web exclusivos para negócios
            que exigem execução impecável e suporte real no pós-venda.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.56, ease: APPLE_EASE }}
            className="mt-9 sm:mt-11 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7"
          >
            <motion.a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              transition={APPLE_SPRING}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#10B981] px-7 py-3.5 text-[15px] font-semibold tracking-[-0.01em] text-[#03140D] shadow-[0_8px_32px_rgba(16,185,129,0.28)] hover:bg-[#14C98E] transition-colors"
            >
              <span>Solicitar diagnóstico</span>
              <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
            </motion.a>

            <motion.a
              href="#projetos"
              initial="rest"
              whileHover="hover"
              animate="rest"
              className="group inline-flex items-center gap-1 text-[15px] font-medium tracking-[-0.01em] text-[#E5E5EA] hover:text-white transition-colors py-2"
            >
              <span>Ver o que já construímos</span>
              <motion.span
                variants={{
                  rest: { x: 0 },
                  hover: { x: 5 },
                }}
                transition={APPLE_SPRING}
                className="inline-flex items-center text-[#10B981]"
              >
                <ChevronRight className="h-4 w-4 stroke-[2.4]" />
              </motion.span>
            </motion.a>
          </motion.div>
        </div>

        <div
          ref={stageContainerRef}
          className="mt-16 sm:mt-20 lg:mt-24 [perspective:1400px]"
        >
          <motion.div
            style={{
              scale: stageScale,
              rotateX: stageRotateX,
              y: stageY,
              opacity: stageOpacity,
              transformOrigin: "center top",
            }}
            className="relative rounded-[32px] bg-[#111113] hairline-dark shadow-[0_40px_120px_rgba(0,0,0,0.9)] overflow-hidden will-change-transform"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.07] px-5 py-4 sm:px-8 sm:py-5 bg-[#161618]/60">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-[#10B981]/12 text-[#10B981] border border-[#10B981]/20">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold tracking-[-0.01em] text-white">
                    Arquitetura Interativa Masch Tech
                  </p>
                  <p className="text-[12px] text-[#86868B]">
                    Explore ao vivo como estruturamos sistemas sob medida
                  </p>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Demonstrações da Masch Tech"
                className="inline-flex items-center rounded-full bg-black/70 p-1 hairline-dark self-start sm:self-auto"
              >
                {STAGE_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative rounded-full px-3.5 py-1.5 text-[12px] sm:text-[13px] font-medium transition-colors ${
                        isActive ? "text-black" : "text-[#86868B] hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-stage-tab"
                          transition={APPLE_SPRING}
                          className="absolute inset-0 rounded-full bg-white"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-5 sm:p-8 lg:p-10 min-h-[370px] sm:min-h-[390px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {activeTab === "agendamento" && (
                  <motion.div
                    key="tab-agendamento"
                    initial={{ opacity: 0, y: 14, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.985 }}
                    transition={{ duration: 0.35, ease: APPLE_EASE }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
                  >
                    <div className="lg:col-span-5 space-y-5">
                      <div className="inline-flex items-center gap-2 text-[12px] font-medium text-[#10B981]">
                        <CalendarCheck2 className="h-4 w-4" />
                        <span>Motor de agenda proprietário</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] leading-[1.12] text-white">
                        Horário escolhido e confirmado em menos de 10 segundos.
                      </h2>
                      <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#86868B]">
                        Sem filas no WhatsApp e sem conflitos de agenda. Cada
                        profissional acompanha sua grade em tempo real com
                        lembretes automáticos.
                      </p>
                      <div className="grid grid-cols-2 gap-3 pt-1">
                        <div className="rounded-2xl bg-[#161618] p-4 hairline-dark">
                          <p className="text-[12px] text-[#86868B]">Taxa de comparecimento</p>
                          <p className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-white">
                            96,4%
                          </p>
                        </div>
                        <div className="rounded-2xl bg-[#161618] p-4 hairline-dark">
                          <p className="text-[12px] text-[#86868B]">Tempo médio de reserva</p>
                          <p className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-[#10B981]">
                            8,2s
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-7 rounded-[24px] bg-[#161618] p-5 sm:p-6 hairline-dark">
                      <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
                        <div>
                          <p className="text-[13px] font-semibold text-white">
                            Grade disponível — Hoje
                          </p>
                          <p className="text-[12px] text-[#86868B]">
                            Clique em um horário para testar o fluxo
                          </p>
                        </div>
                        <span className="rounded-full bg-[#10B981]/12 px-3 py-1 text-[11px] font-medium text-[#10B981]">
                          Sincronizado
                        </span>
                      </div>

                      <div className="mt-4 space-y-2.5">
                        {DEMO_SLOTS.map((slot, idx) => {
                          const isSelected = selectedSlot === idx;
                          const isConfirmed = confirmedSlot === idx;
                          return (
                            <motion.button
                              key={slot.time}
                              type="button"
                              whileTap={{ scale: 0.985 }}
                              transition={APPLE_SPRING}
                              onClick={() => {
                                setSelectedSlot(idx);
                                setConfirmedSlot(null);
                              }}
                              className={`w-full flex items-center justify-between rounded-2xl px-4 py-3.5 text-left transition-colors border ${
                                isSelected
                                  ? "bg-white/[0.07] border-[#10B981]/50"
                                  : "bg-black/40 border-white/[0.06] hover:bg-white/[0.04]"
                              }`}
                            >
                              <div className="flex items-center gap-3.5">
                                <span
                                  className={`inline-flex items-center justify-center rounded-xl px-2.5 py-1.5 text-[13px] font-semibold tabular-nums ${
                                    isSelected
                                      ? "bg-[#10B981] text-[#03140D]"
                                      : "bg-white/[0.06] text-white"
                                  }`}
                                >
                                  {slot.time}
                                </span>
                                <div>
                                  <p className="text-[14px] font-medium text-white">
                                    {slot.service}
                                  </p>
                                  <p className="text-[12px] text-[#86868B]">
                                    {slot.specialist} · {slot.duration}
                                  </p>
                                </div>
                              </div>
                              <span className="text-[12px] font-medium text-[#A1A1A6]">
                                {isConfirmed ? (
                                  <span className="inline-flex items-center gap-1 text-[#10B981]">
                                    <Check className="h-3.5 w-3.5" />
                                    Confirmado
                                  </span>
                                ) : isSelected ? (
                                  "Selecionado"
                                ) : (
                                  "Livre"
                                )}
                              </span>
                            </motion.button>
                          );
                        })}
                      </div>

                      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-black/60 px-4 py-3.5 border border-white/[0.06]">
                        <div className="text-[13px] text-[#D1D1D6]">
                          <span className="text-[#86868B]">Resumo: </span>
                          <span className="font-medium text-white">
                            {activeSlot.service} às {activeSlot.time}
                          </span>
                        </div>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.95 }}
                          transition={APPLE_SPRING}
                          onClick={() => setConfirmedSlot(selectedSlot)}
                          className={`inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-semibold transition-colors ${
                            confirmedSlot === selectedSlot
                              ? "bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/30"
                              : "bg-white text-black hover:bg-[#F5F5F7]"
                          }`}
                        >
                          {confirmedSlot === selectedSlot ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              Reserva simulada
                            </>
                          ) : (
                            "Confirmar horário"
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "performance" && (
                  <motion.div
                    key="tab-performance"
                    initial={{ opacity: 0, y: 14, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.985 }}
                    transition={{ duration: 0.35, ease: APPLE_EASE }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
                  >
                    <div className="lg:col-span-5 space-y-5">
                      <div className="inline-flex items-center gap-2 text-[12px] font-medium text-[#10B981]">
                        <Gauge className="h-4 w-4" />
                        <span>Velocidade de nível nativo</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] leading-[1.12] text-white">
                        Sites que abrem antes do cliente piscar.
                      </h2>
                      <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#86868B]">
                        Arquitetura moderna em Next.js com renderização otimizada,
                        imagens de última geração e zero código inchado.
                      </p>

                      <div className="inline-flex items-center gap-1 rounded-full bg-[#161618] p-1 hairline-dark">
                        {(["4g", "fibra"] as const).map((profile) => (
                          <button
                            key={profile}
                            type="button"
                            onClick={() => setNetworkProfile(profile)}
                            className={`relative rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors ${
                              networkProfile === profile
                                ? "text-black"
                                : "text-[#86868B] hover:text-white"
                            }`}
                          >
                            {networkProfile === profile && (
                              <motion.span
                                layoutId="network-profile-pill"
                                transition={APPLE_SPRING}
                                className="absolute inset-0 rounded-full bg-white"
                              />
                            )}
                            <span className="relative z-10">
                              {profile === "4g" ? "Rede 4G Móvel" : "Fibra Óptica"}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-7 rounded-[24px] bg-[#161618] p-5 sm:p-6 hairline-dark space-y-5">
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          {
                            label: "LCP",
                            value: networkProfile === "4g" ? "0.48s" : "0.24s",
                          },
                          { label: "Estabilidade", value: "0.00" },
                          { label: "Performance", value: "99/100" },
                        ].map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-2xl bg-black/55 p-4 border border-white/[0.06]"
                          >
                            <p className="text-[11px] uppercase tracking-[0.06em] text-[#86868B]">
                              {metric.label}
                            </p>
                            <motion.p
                              key={`${metric.label}-${networkProfile}`}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={APPLE_SPRING}
                              className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-white tabular-nums"
                            >
                              {metric.value}
                            </motion.p>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-3.5 pt-1">
                        <div>
                          <div className="flex justify-between text-[12px] mb-1.5">
                            <span className="font-medium text-white">Masch Tech (Next.js Edge)</span>
                            <span className="text-[#10B981] font-semibold tabular-nums">
                              {networkProfile === "4g" ? "480 ms" : "240 ms"}
                            </span>
                          </div>
                          <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: networkProfile === "4g" ? "22%" : "13%" }}
                              transition={{ duration: 0.7, ease: APPLE_EASE }}
                              className="h-full rounded-full bg-[#10B981]"
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-[12px] mb-1.5">
                            <span className="text-[#86868B]">Sites convencionais pesados</span>
                            <span className="text-[#86868B] tabular-nums">
                              {networkProfile === "4g" ? "3.800 ms" : "1.950 ms"}
                            </span>
                          </div>
                          <div className="h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: networkProfile === "4g" ? "92%" : "68%" }}
                              transition={{ duration: 0.85, ease: APPLE_EASE }}
                              className="h-full rounded-full bg-white/20"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "operacao" && (
                  <motion.div
                    key="tab-operacao"
                    initial={{ opacity: 0, y: 14, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.985 }}
                    transition={{ duration: 0.35, ease: APPLE_EASE }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
                  >
                    <div className="lg:col-span-5 space-y-5">
                      <div className="inline-flex items-center gap-2 text-[12px] font-medium text-[#10B981]">
                        <ShieldCheck className="h-4 w-4" />
                        <span>Acompanhamento real</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] leading-[1.12] text-white">
                        Seu sistema no ar, monitorado e evoluindo todo mês.
                      </h2>
                      <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#86868B]">
                        Você fala direto com quem construiu o código. Sem
                        chamados perdidos, sem depender de terceiros para ajustes.
                      </p>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {[
                        {
                          icon: Activity,
                          title: "Monitoramento 24/7",
                          metric: "99,98% uptime",
                          detail: "Alertas proativos antes de qualquer impacto.",
                        },
                        {
                          icon: Clock3,
                          title: "Resposta no WhatsApp",
                          metric: "Média de 6 min",
                          detail: "Atendimento humano direto com a engenharia.",
                        },
                        {
                          icon: ShieldCheck,
                          title: "Segurança & SSL",
                          metric: "Backups diários",
                          detail: "Certificados renovados e proteção contínua.",
                        },
                        {
                          icon: Sparkles,
                          title: "Evolução contínua",
                          metric: "Deploys sem queda",
                          detail: "Melhorias e novos recursos sem parar o negócio.",
                        },
                      ].map((item, idx) => {
                        const Icon = item.icon;
                        return (
                          <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.4,
                              delay: idx * 0.06,
                              ease: APPLE_EASE,
                            }}
                            className="rounded-2xl bg-[#161618] p-4 sm:p-5 hairline-dark"
                          >
                            <div className="flex items-center justify-between">
                              <Icon className="h-4 w-4 text-[#10B981]" />
                              <span className="text-[11px] font-semibold text-white bg-white/[0.07] px-2.5 py-0.5 rounded-full">
                                {item.metric}
                              </span>
                            </div>
                            <p className="mt-3 text-[14px] font-semibold text-white">
                              {item.title}
                            </p>
                            <p className="mt-1 text-[12px] leading-relaxed text-[#86868B]">
                              {item.detail}
                            </p>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
