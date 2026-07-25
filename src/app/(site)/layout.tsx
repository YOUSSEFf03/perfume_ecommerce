import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Inter } from "next/font/google";
import "../globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloatButton } from "@/components/layout/whatsapp-float-button";
import { siteConfig } from "@/lib/site-config";
import { getSiteSettings, FALLBACK_SITE_SETTINGS } from "@/lib/api/site-settings";
import { getCategories } from "@/lib/api/categories";
import { SiteSettingsProvider } from "@/lib/site-settings-context";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — Luxury Perfumes, Makeup, Fashion & Jewelry`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: "website",
  },
};

async function loadSiteSettings() {
  try {
    return await getSiteSettings();
  } catch (error) {
    console.error("Failed to load site settings from the API, using fallback copy:", error);
    return FALLBACK_SITE_SETTINGS;
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, categories] = await Promise.all([
    loadSiteSettings(),
    getCategories().catch(() => []),
  ]);

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <SiteSettingsProvider settings={settings}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer categories={categories} />
          <WhatsAppFloatButton />
        </SiteSettingsProvider>
      </body>
    </html>
  );
}
