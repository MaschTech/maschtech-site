export const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

export const APPLE_SPRING = {
  type: "spring",
  stiffness: 260,
  damping: 28,
} as const;

export const APPLE_SPRING_SOFT = {
  type: "spring",
  stiffness: 180,
  damping: 26,
  mass: 0.9,
} as const;

export const SITE_CONFIG = {
  name: "Masch Tech",
  tagline: "Sistemas sob medida. Entregues no prazo. Acompanhados de perto.",
  description:
    "Criamos sites ultrarrápidos e sistemas web exclusivos para negócios que exigem execução impecável e suporte real no pós-venda.",
  whatsappNumber: "5511974466886",
  whatsappDefaultMessage:
    "Olá! Quero solicitar um diagnóstico para o meu projeto com a Masch Tech.",
  instagramHandle: "@maschtech",
  instagramUrl: "https://instagram.com/maschtech",
  email: "joaopedro.maschion@gmail.com",
  projects: {
    sessentaMaisMobi: "https://www.60maismobi.com.br/",
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? SITE_CONFIG.whatsappDefaultMessage
  );
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`;
}
