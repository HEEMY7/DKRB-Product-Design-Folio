import "@fontsource-variable/inter/index.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import { CustomCursor } from "@/components/v2/custom-cursor";

export const metadata: Metadata = {
  title: "Dominic Kirby — Product designer, London",
  description:
    "Dominic Kirby is a product designer in London, designing interfaces for AI and commerce and building the systems behind them.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#F8F8F8",
  colorScheme: "light",
};

const introScript = `try{if(sessionStorage.getItem("v2:intro"))document.documentElement.dataset.introSeen="1";sessionStorage.setItem("v2:intro","1")}catch(e){}`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className="bg-background" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <a className="skip-link label" href="#main">
          Skip to content
        </a>
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
