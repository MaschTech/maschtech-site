"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Expand, Lock, X } from "lucide-react";
import { APPLE_EASE, APPLE_SPRING, SITE_CONFIG } from "@/config/site";

interface ProjectItem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  category: string;
  problem: string;
  result: string;
  imageSrc: string;
  imageAlt: string;
  imageSurface: "dark" | "light";
  url?: string;
  accessNote: string;
  highlights: { label: string; value: string }[];
}

const PROJECTS: ProjectItem[] = [
  {
    id: "barbearia-guimaraes",
    index: "01",
    name: "Barbearia Guimarães",
    subtitle: "Sistema Interno de Agendamento",
    category: "Sistema Web Sob Medida",
    problem:
      "Agendamentos manuais espalhados no WhatsApp geravam conflitos de horário, demora no atendimento e falta de controle do faturamento e da grade diária do barbeiro.",
    result:
      "Painel exclusivo de operação com agenda por dia, semana e mês, busca rápida por cliente ou WhatsApp, bloqueio de horários, próximo encaixe livre e previsão de faturamento em tempo real.",
    imageSrc: "/projects/barbearia-guimaraes.png",
    imageAlt: "Tela real do sistema de agendamento da Barbearia Guimarães",
    imageSurface: "dark",
    accessNote: "Uso interno exclusivo do barbeiro",
    highlights: [
      { label: "Visão de agenda", value: "Dia · Sem · Mês" },
      { label: "Controle", value: "Faturamento real" },
      { label: "Acesso", value: "Painel privado" },
    ],
  },
  {
    id: "sessenta-mais-mobi",
    index: "02",
    name: "60+ Mobi",
    subtitle: "Plataforma Institucional",
    category: "Presença Digital & Acessibilidade",
    problem:
      "A operação de transporte humanizado porta a porta precisava transmitir confiança imediata para famílias e oferecer leitura extremamente confortável para o público 60+ em qualquer tela.",
    result:
      "Plataforma institucional limpa com ajuste de fonte acessível (A+), carregamento ultrarrápido e fluxo direto de pré-agendamento e contato no WhatsApp.",
    imageSrc: "/projects/60mais-mobi.jpg",
    imageAlt: "Tela real da plataforma institucional 60+ Mobi",
    imageSurface: "light",
    url: SITE_CONFIG.projects.sessentaMaisMobi,
    accessNote: "Projeto publicado no ar",
    highlights: [
      { label: "Acessibilidade", value: "Controle A+" },
      { label: "Conversão", value: "WhatsApp direto" },
      { label: "Experiência", value: "Mobile-first" },
    ],
  },
];

function ProjectCard({
  project,
  onInView,
  onOpenLightbox,
}: {
  project: ProjectItem;
  onInView: (id: string) => void;
  onOpenLightbox: (project: ProjectItem) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    mass: 0.45,
  });

  const scale = useTransform(smooth, [0, 1], [0.95, 1]);
  const opacity = useTransform(smooth, [0, 0.4, 1], [0.55, 0.9, 1]);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          onInView(project.id);
        }
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [onInView, project.id]);

  return (
    <motion.article
      ref={cardRef}
      id={project.id}
      style={{ scale, opacity }}
      className="rounded-[28px] bg-[#161618] p-6 sm:p-8 lg:p-9 hairline-dark shadow-[0_30px_90px_rgba(0,0,0,0.6)] will-change-transform scroll-mt-28"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2.5">
          <span className="text-[12px] font-semibold tabular-nums text-[#10B981]">
            {project.index}
          </span>
          <span className="h-1 w-1 rounded-full bg-white/25" />
          <span className="text-[12px] font-medium text-[#A1A1A6]">
            {project.category}
          </span>
        </div>

        {project.url ? (
          <motion.a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            transition={APPLE_SPRING}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-black hover:bg-[#F5F5F7] transition-colors"
          >
            <span>Abrir projeto</span>
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.4]" />
          </motion.a>
        ) : (
          <motion.button
            type="button"
            onClick={() => onOpenLightbox(project)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            transition={APPLE_SPRING}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-4 py-2 text-[13px] font-medium text-white border border-white/[0.1] hover:bg-white/[0.14] transition-colors"
          >
            <Lock className="h-3.5 w-3.5 text-[#10B981]" />
            <span>Ampliar sistema</span>
          </motion.button>
        )}
      </div>

      <div className="mt-5">
        <h3 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold tracking-[-0.035em] leading-[1.08] text-white">
          {project.name}
          <span className="block text-[#86868B] font-medium text-xl sm:text-2xl mt-1">
            {project.subtitle}
          </span>
        </h3>
      </div>

      <motion.button
        type="button"
        onClick={() => onOpenLightbox(project)}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        transition={APPLE_SPRING}
        aria-label={`Ampliar captura real de ${project.name}`}
        className={`group relative mt-6 block w-full overflow-hidden rounded-[22px] hairline-dark text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
          project.imageSurface === "dark" ? "bg-[#080809]" : "bg-[#FAF8F4]"
        }`}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src={project.imageSrc}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 660px"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="flex items-center justify-between gap-3 bg-[#0B0B0D]/95 px-4 py-3 border-t border-white/[0.08]">
          <span className="inline-flex items-center gap-2 text-[12px] text-[#D1D1D6]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            {project.accessNote}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#A1A1A6] group-hover:text-white transition-colors">
            <Expand className="h-3.5 w-3.5" />
            Ampliar tela
          </span>
        </div>
      </motion.button>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-black/55 p-4 sm:p-5 border border-white/[0.06]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#86868B]">
            Problema resolvido
          </p>
          <p className="mt-2 text-[14px] leading-relaxed text-[#D1D1D6]">
            {project.problem}
          </p>
        </div>

        <div className="rounded-2xl bg-black/55 p-4 sm:p-5 border border-[#10B981]/20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#10B981]">
            Resultado entregue
          </p>
          <p className="mt-2 text-[14px] leading-relaxed text-white/95">
            {project.result}
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
        {project.highlights.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl bg-white/[0.03] px-3.5 py-3 border border-white/[0.06]"
          >
            <p className="text-[11px] text-[#86868B]">{item.label}</p>
            <p className="mt-0.5 text-[14px] sm:text-[15px] font-semibold text-white tracking-[-0.02em]">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </motion.article>
  );
}

export function ProjectsShowcase() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!lightboxProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxProject]);

  const activeProject =
    PROJECTS.find((item) => item.id === activeId) ?? PROJECTS[0];

  const scrollToProject = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section
      id="projetos"
      className="relative bg-black text-white py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: APPLE_EASE }}
            >
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#10B981]">
                Projetos em Produção
              </p>
              <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-[-0.04em] leading-[1.05] text-white">
                Construídos para operar de verdade.
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#86868B]">
                Cada entrega nasce de um problema operacional concreto e vai ao
                ar com foco absoluto em velocidade, clareza e resultado.
              </p>
            </motion.div>

            <div className="mt-8 space-y-2.5">
              {PROJECTS.map((project) => {
                const isActive = activeId === project.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => scrollToProject(project.id)}
                    className={`relative w-full flex items-center justify-between rounded-2xl px-4 py-3.5 text-left transition-colors border ${
                      isActive
                        ? "bg-[#161618] border-white/[0.12] text-white"
                        : "bg-transparent border-white/[0.05] text-[#86868B] hover:border-white/[0.1] hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-sticky-bar"
                        transition={APPLE_SPRING}
                        className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-[#10B981]"
                      />
                    )}
                    <div className="pl-2">
                      <p className="text-[14px] font-semibold tracking-[-0.015em]">
                        {project.name}
                      </p>
                      <p className="text-[12px] text-[#86868B]">
                        {project.subtitle}
                      </p>
                    </div>
                    <span
                      className={`text-[12px] font-semibold tabular-nums ${
                        isActive ? "text-[#10B981]" : "text-[#6E6E73]"
                      }`}
                    >
                      {project.index}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="hidden lg:block mt-6 rounded-2xl bg-[#0B0B0D] p-5 hairline-dark min-h-[124px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: APPLE_EASE }}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#10B981]">
                    Em destaque · {activeProject.index}
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#D1D1D6]">
                    {activeProject.result}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8 sm:space-y-10">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onInView={setActiveId}
                onOpenLightbox={setLightboxProject}
              />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {lightboxProject && (
          <motion.div
            key="project-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: APPLE_EASE }}
            onClick={() => setLightboxProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-2xl p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={APPLE_SPRING}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-5xl rounded-[28px] bg-[#161618] p-4 sm:p-6 hairline-dark shadow-[0_40px_120px_rgba(0,0,0,0.9)]"
            >
              <div className="flex items-center justify-between gap-4 pb-4">
                <div>
                  <p className="text-[15px] font-semibold text-white">
                    {lightboxProject.name} — {lightboxProject.subtitle}
                  </p>
                  <p className="text-[12px] text-[#86868B]">
                    {lightboxProject.accessNote}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {lightboxProject.url && (
                    <motion.a
                      href={lightboxProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.95 }}
                      transition={APPLE_SPRING}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[12px] font-semibold text-black"
                    >
                      <span>Abrir site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </motion.a>
                  )}

                  <motion.button
                    type="button"
                    aria-label="Fechar prévia ampliada"
                    whileTap={{ scale: 0.92 }}
                    transition={APPLE_SPRING}
                    onClick={() => setLightboxProject(null)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.08] text-white hover:bg-white/[0.16] transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>

              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] hairline-dark bg-black">
                <Image
                  src={lightboxProject.imageSrc}
                  alt={lightboxProject.imageAlt}
                  fill
                  sizes="(max-width: 1280px) 95vw, 1024px"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
