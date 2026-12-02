import type { Metadata } from "next";
import { Onest, Unbounded } from "next/font/google";
import "./globals.css";
import { ServiceWorker } from "@/components/pwa/ServiceWorker";
import { ErrorReporter } from "@/components/ErrorReporter";
import { LEGACY_THEMES, PALETTE_IDS, THEME_COOKIE } from "@/lib/themes";

// Runs before first paint so the chosen theme never flashes in. Old theme names map to new ones.
const themeScript = `(function(){try{var m=document.cookie.match(/(?:^|; )${THEME_COOKIE}=([a-z-]+)/);var t=m&&m[1];var L=${JSON.stringify(LEGACY_THEMES)};if(t&&L[t])t=L[t];if(t&&${JSON.stringify(PALETTE_IDS)}.indexOf(t.replace(/-dark$/,""))>=0)document.documentElement.dataset.theme=t;}catch(e){}})();`;

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

// Headings only, sparingly: the budget app's display face.
const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Uspeyka — планер дел",
  applicationName: "Uspeyka",
  appleWebApp: {
    capable: true,
    title: "Uspeyka",
    statusBarStyle: "default",
  },
  description: "Планер на день, неделю и месяц с достижениями",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${onest.variable} ${unbounded.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <ServiceWorker />
        <ErrorReporter />
      </body>
    </html>
  );
}
