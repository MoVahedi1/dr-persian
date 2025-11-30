import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "کلینیک زیبایی رز نویر | Rose Noir Beauty Clinic - تهران",
  description: "کلینیک زیبایی لوکس رز نویر در تهران - خدمات تخصصی جوانسازی، لیزر، موی سر، بوتاکس، فیلر و زیبایی با بهترین پزشکان و تجهیزات روز دنیا",
  keywords: ["کلینیک زیبایی", "بوتاکس", "فیلر", "لیزر مو", "جوانسازی", "موی سر", "تهران", "رز نویر", "Rose Noir"],
  authors: [{ name: "Rose Noir Beauty Clinic" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "کلینیک زیبایی رز نویر | Rose Noir Beauty Clinic",
    description: "کلینیک زیبایی لوکس رز نویر در تهران - خدمات تخصصی جوانسازی و زیبایی",
    url: "https://rosenoir.ir",
    siteName: "Rose Noir Beauty Clinic",
    type: "website",
    locale: "fa_IR",
  },
  twitter: {
    card: "summary_large_image",
    title: "کلینیک زیبایی رز نویر",
    description: "کلینیک زیبایی لوکس رز نویر در تهران",
  },
  alternates: {
    canonical: "https://rosenoir.ir",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body
        className={`${vazirmatn.variable} font-vazirmatn antialiased bg-black text-white`}
      >
        <Header />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
