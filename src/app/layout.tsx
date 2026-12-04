import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import { MotionProvider } from "@/components/MotionProvider";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — Sistemas Sob Medida & Sites Ultrarrápidos`,
  description: SITE_CONFIG.description,
  icons: {
    icon: "/masch-tech-logo.jpg",
    apple: "/masch-tech-logo.jpg",
  },
  openGraph: {
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="scroll-smooth antialiased">
      <body className="min-h-screen bg-black text-white selection:bg-[#10B981]/30 selection:text-white overflow-x-clip">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
