import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { ToastProvider } from "@/contexts/ToastContext";
import "@/styles/globals.scss";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { template: "%s | Tudo Incluso Admin", default: "Tudo Incluso Admin" },
  description: "Painel administrativo da Tudo Incluso Store.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0F5A43",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${geist.variable} ${geistMono.variable} ${spaceGrotesk.variable}`}>
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
