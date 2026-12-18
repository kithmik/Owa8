import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://owa8.com"),
  title: "OWA8 — Explore. Learn. Build. Think.",
  description:
    "A technology learning and discovery platform for programming, QA, tools, and thoughtful technology commentary.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "OWA8",
    title: "OWA8 — Explore. Learn. Build. Think.",
    description:
      "A technology learning and discovery platform for programming, QA, tools, and thoughtful technology commentary.",
  },
  twitter: {
    card: "summary",
    title: "OWA8 — Explore. Learn. Build. Think.",
    description:
      "A technology learning and discovery platform for programming, QA, tools, and thoughtful technology commentary.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetBrainsMono.variable} min-h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <Link className="skip-link" href="#main-content">
          Skip to main content
        </Link>
        <SiteHeader />
        <main
          id="main-content"
          className="site-container w-full flex-1 py-10 md:py-14"
        >
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
