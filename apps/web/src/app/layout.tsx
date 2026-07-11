import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { ClientLayout } from "@/components/layout/ClientLayout";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { Toaster } from "@/components/ui/toast";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/shared/JsonLd";
import { PWARegister } from "@/components/shared/PWARegister";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} - ${siteConfig.description}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.author }],
  creator: siteConfig.author,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} - ${siteConfig.description}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} - ${siteConfig.description}`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <a href="#main" className="skip-to-content">
          Bỏ qua tới nội dung chính
        </a>
        <div className="grain-overlay" aria-hidden="true" />
        <OrganizationJsonLd />
        <WebSiteJsonLd />
        <PWARegister />
        <Providers>
          <ClientLayout>
            {children}
            <Toaster />
            <CookieConsent />
          </ClientLayout>
        </Providers>
      </body>
    </html>
  );
}
