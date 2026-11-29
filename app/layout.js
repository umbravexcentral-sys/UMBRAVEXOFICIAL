import "./globals.css";
import { Sora, Unbounded, JetBrains_Mono } from "next/font/google";
import Menu from "@/components/Menu";
import Rodape from "@/components/Rodape";
import { site } from "@/content/site";

// Fontes do site (as mesmas da versão original)
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const unbounded = Unbounded({ subsets: ["latin"], variable: "--font-unbounded", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata = {
  title: { default: site.nome, template: `%s | ${site.nome}` },
  description: site.descricao,
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#07040f" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${sora.variable} ${unbounded.variable} ${mono.variable}`}>
      <body>
        <Menu />
        <main className="wrap">{children}</main>
        <Rodape />
      </body>
    </html>
  );
}
