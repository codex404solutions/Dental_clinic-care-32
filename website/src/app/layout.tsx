import type { Metadata } from "next";
import { Manrope, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CLINIC_PROFILE } from "@/data/clinic";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const notoBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(CLINIC_PROFILE.siteUrl),
  title: {
    default: "CARE 32 Dental Clinic & Implant Centre — Chingrighata, Kolkata",
    template: "%s | CARE 32 Dental Clinic & Implant Centre",
  },
  description:
    "Factual clinic information, dental consultation services, practitioner details, hours, and directions for CARE 32 Dental Clinic & Implant Centre in Chingrighata, Kolkata.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${notoBengali.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[var(--color-white)] text-[var(--color-ink)]">
        <LanguageProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
