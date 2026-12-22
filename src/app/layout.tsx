import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import { PROFILE } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const title = `${PROFILE.name} | ${PROFILE.role}`;
const description = `${PROFILE.roleLong}. ${PROFILE.headline}`;

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.url),
  title: { default: title, template: `%s | ${PROFILE.name}` },
  description,
  keywords: [
    "Senior Shopify Developer", "Shopify Plus", "Liquid", "Shopify Hydrogen", "Shopify Remix app",
    "Shopify Flow", "Project Lead", PROFILE.name,
  ],
  openGraph: {
    title,
    description,
    url: PROFILE.url,
    siteName: PROFILE.name,
    images: [{ url: PROFILE.photo }],
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description, images: [PROFILE.photo] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#07090a" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          "min-h-screen bg-[#07090a] font-sans text-white antialiased selection:bg-lime selection:text-black",
          sans.variable,
          display.variable,
          mono.variable,
        )}
      >
        <div aria-hidden className="noise pointer-events-none fixed inset-0 z-[60] opacity-[0.035]" />
        {children}
      </body>
    </html>
  );
}
