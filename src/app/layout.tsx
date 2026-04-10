import type { Metadata } from "next";

import "@/styles/globals.css";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import StoreProvider from "@/components/StoreProvider";
import AdmissionDisclaimerModal from "@/components/shared/AdmissionDisclaimerModal";
import { Inter, Outfit } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nigeria British University",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  description: "Developing Potential we trust",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} font-inter antialiased`}>
        <StoreProvider>
          <AdmissionDisclaimerModal />
          <Navbar />
          {children}
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
