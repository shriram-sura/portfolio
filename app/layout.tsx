import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PageTransition } from "@/components/page-transition";
import {
  HAS_CONFIRMED_PRODUCTION_URL,
  IS_PREVIEW_DEPLOYMENT,
  PROFILE,
  SITE_URL,
} from "@/data/portfolio";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  ...(HAS_CONFIRMED_PRODUCTION_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: {
    default: "Shriram Sura — Aspiring Software Engineer | AI & Full-Stack Development",
    template: "%s | Shriram Sura",
  },
  description:
    "Explore the projects, engineering experience and technical skills of Shriram Sura, an aspiring software engineer focused on AI systems and full-stack development in Hyderabad, India.",
  keywords: [
    "Shriram Sura",
    "AI Engineering",
    "Software Engineering",
    "Full-Stack Developer",
    "Yield LLM Router",
    "RetainIQ",
    "Smart Canteen",
    "CBIT Hyderabad",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  creator: PROFILE.name,
  ...(HAS_CONFIRMED_PRODUCTION_URL ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    type: "website",
    locale: "en_IN",
    ...(HAS_CONFIRMED_PRODUCTION_URL ? { url: SITE_URL } : {}),
    siteName: PROFILE.name,
    title: "Shriram Sura — Aspiring Software Engineer | AI & Full-Stack Development",
    description:
      "Explore the projects, engineering experience and technical skills of Shriram Sura, an aspiring software engineer focused on AI systems and full-stack development in Hyderabad, India.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shriram Sura — Aspiring Software Engineer | AI & Full-Stack Development",
    description:
      "Aspiring Software Engineer | AI & Full-Stack Development portfolio featuring Yield, RetainIQ, and Smart Canteen.",
  },
  robots: IS_PREVIEW_DEPLOYMENT
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = window.localStorage.getItem('shriram-portfolio-theme');
    var theme = (stored === 'light' || stored === 'dark') ? stored : 'dark';
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = 'dark';
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="swiss-grid-bg flex min-h-dvh flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <AppProviders>
          <Navbar />
          <main id="main-content" className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
