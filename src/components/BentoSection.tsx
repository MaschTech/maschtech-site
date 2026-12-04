"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Check,
  CheckCheck,
  Lock,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { APPLE_EASE, APPLE_SPRING } from "@/config/site";

const TIMELINE_STEPS = [
  {
    id: "diagnostico",
    label: "Diagnóstico",
    window: "Dias 01 – 02",
    deliverable: "Escopo fechado, arquitetura definida e data de entrega travada.",
    progress: 18,
  },
  {
    id: "construcao",
    label: "Construção",
    window: "Dias 03 – 12",
    deliverable: "Desenvolvimento em sprints com previews reais no link de homologação.",
    progress: 58,
  },
  {
    id: "no-ar",
    label: "No Ar",
    window: "Dia 14 · Pontual",
    deliverable: "Publicação sem atrito, treinamento rápido e acompanhamento ativo.",
    progress: 100,
  },
] as const;

const SUPPORT_SCENARIOS = [
  {
    client: "Conseguimos abrir mais um horário na agenda de sábado?",
    clientTime: "10:14",
    reply: "Pronto! Horário liberado, sincronizado e já recebendo agendamentos.",
    replyTime: "10:18",
    elapsed: "Respondido em 4 min",
  },
  {
    client: "Precisamos atualizar o banner da campanha institucional hoje.",
    clientTime: "15:40",
    reply: "Atualizado em produção e otimizado para mobile. Pode conferir no ar!",
    replyTime: "15:46",
    elapsed: "Respondido em 6 min",
  },
] as const;

const BOOKING_SLOTS = {
  hoje: ["09:30", "10:15", "11:00", "14:00", "15:30", "16:45"],
  amanha: ["09:00", "10:30", "13:15", "14:45", "16:00", "17:30"],
} as const;

const TELEMETRY_MODES = {
  velocidade: [
    { label: "Carregamento inicial (LCP)", value: "0.38s", fill: 96 },
    { label: "Resposta de servidor (TTFB)", value: "42 ms", fill: 94 },
    { label: "Estabilidade visual (CLS)", value: "0.00", fill: 100 },
  ],
  manutencao: [
    { label: "Backups automáticos criptografados", value: "Diário", fill: 100 },
    { label: "Atualizações de segurança & SSL", value: "Ativo", fill: 100 },
    { label: "Disponibilidade monitorada", value: "99,98%", fill: 99 },
  ],
} as const;

function TimelineCard() {
  const [activeStep, setActiveStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % TIMELINE_STEPS.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const current = TIMELINE_STEPS[activeStep];

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: APPLE_EASE }}
      className="lg:col-span-7 flex flex-col justify-between rounded-[28px] bg-white p-7 sm:p-9 hairline-light shadow-[0_12px_40px_rgba(0,0,0,0.04)]"
    >
      <div>
        <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#10B981]">
          Prazo Honrado
        </span>
        <h3 className="mt-2.5 text-2xl sm:text-[2rem] font-semibold tracking-[-0.035em] leading-[1.1] text-[#1D1D1F]">
          Cronograma travado. Entrega na data.
        </h3>
        <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#6E6E73]">
          Você acompanha cada marco com clareza desde o primeiro dia. Sem
          promessas vagas, sem surpresas no meio do caminho.
        </p>
      </div>

      <div className="mt-8 rounded-[22px] bg-[#F5F5F7] p-5 sm:p-6 border border-black/[0.04]">
        <div className="relative pt-2 pb-1">
          <div className="relative mx-4 sm:mx-8 h-[3px] rounded-full bg-black/[0.08] overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-[#10B981]"
              animate={{ width: `${current.progress}%` }}
              transition={{ duration: 0.75, ease: APPLE_EASE }}
            />
          </div>

          <div className="relative -mt-4 grid grid-cols-3 gap-2">
            {TIMELINE_STEPS.map((step, index) => {
              const isCompleted = index < activeStep;
              const isCurrent = index === activeStep;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    setAutoPlay(false);
                    setActiveStep(index);
                  }}
                  className="group flex flex-col items-center text-center focus-visible:outline-none"
                >
                  <motion.span
                    animate={{
                      scale: isCurrent ? 1.12 : 1,
                      backgroundColor:
                        isCompleted || isCurrent ? "#10B981" : "#FFFFFF",
                      borderColor:
                        isCompleted || isCurrent
                          ? "#10B981"
                          : "rgba(0,0,0,0.12)",
                    }}
                    transition={APPLE_SPRING}
                    className="relative flex h-7 w-7 items-center justify-center rounded-full border-2 shadow-sm"
                  >
                    {isCurrent && (
                      <motion.span
                        layoutId="timeline-active-ring"
                        transition={APPLE_SPRING}
                        className="absolute -inset-1.5 rounded-full border-2 border-[#10B981]/30"
                      />
                    )}
                    {isCompleted || (isCurrent && index === 2) ? (
                      <Check className="h-3.5 w-3.5 text-white stroke-[3]" />
                    ) : (
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isCurrent ? "bg-white" : "bg-black/20"
                        }`}
                      />
                    )}
                  </motion.span>

                  <span
                    className={`mt-3 text-[13px] sm:text-[14px] font-semibold tracking-[-0.015em] transition-colors ${
                      isCurrent
                        ? "text-[#1D1D1F]"
                        : isCompleted
                        ? "text-[#1D1D1F]/80"
                        : "text-[#86868B] group-hover:text-[#1D1D1F]"
                    }`}
                  >
                    {step.label}
                  </span>
                  <span className="mt-0.5 text-[11px] font-medium text-[#86868B]">
                    {step.window}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-white p-4 border border-black/[0.05] min-h-[76px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: APPLE_EASE }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 w-full"
            >
              <p className="text-[13.5px] leading-snug text-[#1D1D1F] font-medium">
                {current.deliverable}
              </p>
              <span className="inline-flex items-center gap-1.5 self-start sm:self-center shrink-0 rounded-full bg-[#10B981]/10 px-3 py-1 text-[11px] font-semibold text-[#059669]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                {current.window}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.article>
  );
}

function SupportCard() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [phase, setPhase] = useState<"client" | "typing" | "replied">("client");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("typing"), 520);
    const t2 = setTimeout(() => setPhase("replied"), 1350);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [scenarioIdx]);

  const handleSimulate = () => {
    setPhase("client");
    setScenarioIdx((prev) => (prev + 1) % SUPPORT_SCENARIOS.length);
  };

  const scenario = SUPPORT_SCENARIOS[scenarioIdx];

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: 0.08, ease: APPLE_EASE }}
      className="lg:col-span-5 flex flex-col justify-between rounded-[28px] bg-white p-7 sm:p-9 hairline-light shadow-[0_12px_40px_rgba(0,0,0,0.04)]"
    >
      <div>
        <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#10B981]">
          Pós-Venda & Suporte
        </span>
        <h3 className="mt-2.5 text-2xl sm:text-[2rem] font-semibold tracking-[-0.035em] leading-[1.1] text-[#1D1D1F]">
          Pós-venda que não some.
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[#6E6E73]">
          Atendimento ágil direto no WhatsApp com a equipe técnica que desenhou
          o seu projeto.
        </p>
      </div>

      <div className="mt-7 rounded-[22px] bg-[#F5F5F7] p-4 sm:p-5 border border-black/[0.04] flex flex-col justify-between min-h-[230px]">
        <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#1D1D1F] text-[11px] font-bold text-white">
              MT
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#10B981] ring-2 ring-[#F5F5F7]" />
            </span>
            <div>
              <p className="text-[13px] font-semibold text-[#1D1D1F] leading-tight">
                Suporte Masch Tech
              </p>
              <p className="text-[11px] text-[#059669] font-medium">
                Online agora · WhatsApp direto
              </p>
            </div>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            transition={APPLE_SPRING}
            onClick={handleSimulate}
            aria-label="Simular novo atendimento"
            className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#1D1D1F] border border-black/[0.07] hover:bg-black/[0.03] transition-colors"
          >
            <RotateCcw className="h-3 w-3 text-[#6E6E73]" />
            Simular
          </motion.button>
        </div>

        <div className="mt-4 space-y-2.5">
          <motion.div
            key={`client-${scenarioIdx}`}
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={APPLE_SPRING}
            className="ml-auto max-w-[88%] rounded-2xl rounded-tr-md bg-white px-3.5 py-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-black/[0.05]"
          >
            <p className="text-[13px] leading-snug text-[#1D1D1F]">
              {scenario.client}
            </p>
            <p className="mt-1 text-right text-[10px] text-[#86868B] tabular-nums">
              {scenario.clientTime}
            </p>
          </motion.div>

          <AnimatePresence mode="wait">
            {phase === "typing" && (
              <motion.div
                key="typing"
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={APPLE_SPRING}
                className="inline-flex items-center gap-1 rounded-2xl rounded-tl-md bg-[#1D1D1F] px-4 py-3"
              >
                {[0, 1, 2].map((dot) => (
                  <motion.span
                    key={dot}
                    className="h-1.5 w-1.5 rounded-full bg-white/70"
                    animate={{ y: [0, -3.5, 0], opacity: [0.4, 1, 0.4] }}
                    transition={{
                      duration: 0.7,
                      repeat: Infinity,
                      delay: dot * 0.14,
                    }}
                  />
                ))}
              </motion.div>
            )}

            {phase === "replied" && (
              <motion.div
                key={`reply-${scenarioIdx}`}
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={APPLE_SPRING}
                className="max-w-[90%] rounded-2xl rounded-tl-md bg-[#1D1D1F] px-3.5 py-2.5 text-white shadow-sm"
              >
                <p className="text-[13px] leading-snug text-white/95">
                  {scenario.reply}
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-medium text-[#10B981]">
                    {scenario.elapsed}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] text-white/60 tabular-nums">
                    {scenario.replyTime}
                    <CheckCheck className="h-3 w-3 text-[#10B981]" />
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.article>
  );
}

function InteractiveBookingCard() {
  const [day, setDay] = useState<"hoje" | "amanha">("hoje");
  const [selectedTime, setSelectedTime] = useState<string>("14:00");

  const slots = BOOKING_SLOTS[day];

  const handleDayChange = (nextDay: "hoje" | "amanha") => {
    setDay(nextDay);
    setSelectedTime(BOOKING_SLOTS[nextDay][2]);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: APPLE_EASE }}
      className="lg:col-span-5 flex flex-col justify-between rounded-[28px] bg-white p-7 sm:p-9 hairline-light shadow-[0_12px_40px_rgba(0,0,0,0.04)]"
    >
      <div>
        <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#10B981]">
          Sistemas Sob Medida
        </span>
        <h3 className="mt-2.5 text-2xl sm:text-[2rem] font-semibold tracking-[-0.035em] leading-[1.1] text-[#1D1D1F]">
          Feito para a sua operação.
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[#6E6E73]">
          Interfaces táteis e intuitivas desenhadas para o seu fluxo. Clique nos
          horários abaixo e sinta a resposta.
        </p>
      </div>

      <div className="mt-7 rounded-[22px] bg-[#F5F5F7] p-4 sm:p-5 border border-black/[0.04]">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1D1D1F]">
            <Calendar className="h-3.5 w-3.5 text-[#10B981]" />
            <span>Escolha o horário</span>
          </div>

          <div className="inline-flex rounded-full bg-white p-0.5 border border-black/[0.06]">
            {(["hoje", "amanha"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => handleDayChange(option)}
                className={`relative rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                  day === option ? "text-white" : "text-[#6E6E73] hover:text-[#1D1D1F]"
                }`}
              >
                {day === option && (
                  <motion.span
                    layoutId="bento-day-pill"
                    transition={APPLE_SPRING}
                    className="absolute inset-0 rounded-full bg-[#1D1D1F]"
                  />
                )}
                <span className="relative z-10">
                  {option === "hoje" ? "Hoje" : "Amanhã"}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {slots.map((time) => {
            const isSelected = selectedTime === time;
            return (
              <motion.button
                key={`${day}-${time}`}
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.94 }}
                transition={APPLE_SPRING}
                onClick={() => setSelectedTime(time)}
                className={`relative rounded-2xl py-2.5 text-[13px] font-semibold tabular-nums transition-colors border ${
                  isSelected
                    ? "text-white border-transparent"
                    : "bg-white text-[#1D1D1F] border-black/[0.06] hover:border-black/20"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="bento-slot-selected"
                    transition={APPLE_SPRING}
                    className="absolute inset-0 rounded-2xl bg-[#10B981] shadow-[0_6px_18px_rgba(16,185,129,0.32)]"
                  />
                )}
                <span className="relative z-10">{time}</span>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          key={`${day}-${selectedTime}`}
          initial={{ opacity: 0.6, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={APPLE_SPRING}
          className="mt-4 flex items-center justify-between rounded-2xl bg-white px-4 py-3 border border-black/[0.05]"
        >
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#10B981]/15 text-[#059669]">
              <Check className="h-3 w-3 stroke-[3]" />
            </span>
            <span className="text-[12.5px] font-medium text-[#1D1D1F]">
              Reservado para{" "}
              <strong className="font-semibold">
                {day === "hoje" ? "hoje" : "amanhã"} às {selectedTime}
              </strong>
            </span>
          </div>
          <span className="text-[11px] font-semibold text-[#059669]">Instantâneo</span>
        </motion.div>
      </div>
    </motion.article>
  );
}

function PerformanceCard() {
  const [mode, setMode] = useState<"velocidade" | "manutencao">("velocidade");
  const metrics = TELEMETRY_MODES[mode];

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: 0.08, ease: APPLE_EASE }}
      className="lg:col-span-7 flex flex-col justify-between rounded-[28px] bg-white p-7 sm:p-9 hairline-light shadow-[0_12px_40px_rgba(0,0,0,0.04)]"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#10B981]">
            Performance & Recorrência
          </span>
          <h3 className="mt-2.5 text-2xl sm:text-[2rem] font-semibold tracking-[-0.035em] leading-[1.1] text-[#1D1D1F]">
            Sempre rápido. Sempre atualizado.
          </h3>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#6E6E73]">
            Velocidade de abertura imediata, segurança contínua e manutenção
            mensal que mantém seu sistema novo anos depois.
          </p>
        </div>

        <div className="inline-flex self-start rounded-full bg-[#F5F5F7] p-1 border border-black/[0.05] shrink-0">
          {(["velocidade", "manutencao"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMode(tab)}
              className={`relative rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                mode === tab ? "text-white" : "text-[#6E6E73] hover:text-[#1D1D1F]"
              }`}
            >
              {mode === tab && (
                <motion.span
                  layoutId="bento-telemetry-tab"
                  transition={APPLE_SPRING}
                  className="absolute inset-0 rounded-full bg-[#1D1D1F]"
                />
              )}
              <span className="relative z-10">
                {tab === "velocidade" ? "Velocidade" : "Manutenção"}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
        <div className="sm:col-span-4 rounded-[22px] bg-[#1D1D1F] p-5 text-white flex flex-col items-center justify-center relative overflow-hidden">
          <div className="relative h-28 w-28 flex items-center justify-center">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="7"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#10B981"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={264}
                initial={{ strokeDashoffset: 264 }}
                whileInView={{ strokeDashoffset: 264 * 0.02 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.25, ease: APPLE_EASE }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-semibold tracking-[-0.04em] tabular-nums">
                99
              </span>
              <span className="text-[10px] uppercase tracking-[0.08em] text-[#A1A1A6]">
                Core Score
              </span>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-[#10B981]">
            <Zap className="h-3.5 w-3.5" />
            <span>Otimizado para conversão</span>
          </div>
        </div>

        <div className="sm:col-span-8 rounded-[22px] bg-[#F5F5F7] p-5 border border-black/[0.04] flex flex-col justify-between gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: APPLE_EASE }}
              className="space-y-4"
            >
              {metrics.map((metric, idx) => (
                <div key={metric.label}>
                  <div className="flex items-center justify-between text-[13px] mb-1.5">
                    <span className="font-medium text-[#1D1D1F]">
                      {metric.label}
                    </span>
                    <span className="font-semibold text-[#059669] tabular-nums">
                      {metric.value}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-black/[0.07] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${metric.fill}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.85,
                        delay: idx * 0.08,
                        ease: APPLE_EASE,
                      }}
                      className="h-full rounded-full bg-[#10B981]"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-black/[0.06]">
            {[
              { icon: Lock, label: "SSL Automático" },
              { icon: ShieldCheck, label: "Blindagem Ativa" },
              { icon: RefreshCw, label: "Evolução Mensal" },
            ].map((badge) => {
              const Icon = badge.icon;
              return (
                <span
                  key={badge.label}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#1D1D1F] border border-black/[0.05]"
                >
                  <Icon className="h-3 w-3 text-[#10B981]" />
                  {badge.label}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function BentoSection() {
  return (
    <section
      id="solucoes"
      className="relative bg-[#F5F5F7] text-[#1D1D1F] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: APPLE_EASE }}
          className="max-w-3xl"
        >
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#10B981]">
            O Padrão Masch Tech
          </p>
          <h2 className="mt-3 text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.04em] leading-[1.05] text-[#1D1D1F]">
            Precisão técnica em cada detalhe. Previsibilidade do início ao pós-venda.
          </h2>
        </motion.div>

        <div className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          <TimelineCard />
          <SupportCard />
          <InteractiveBookingCard />
          <PerformanceCard />
        </div>
      </div>
    </section>
  );
}
