import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], display: "swap", weight: ["500", "600", "700", "800"] });

const title = "Guardiões da Amazônia | Educação sustentável e protagonismo juvenil";
const description = "Conheça o Guardiões da Amazônia, projeto da Amazônia B que conecta educação, cultura e sustentabilidade na prática em escolas públicas do Amazonas.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title, description,
  openGraph: { title, description, type: "website", locale: "pt_BR", siteName: "Guardiões da Amazônia" },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport: Viewport = { themeColor: "#0b3b27", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${sora.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
