import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { MobileNav } from "../components/layout/MobileNav";
import NextTopLoader from 'nextjs-toploader';
import { ThemeProvider } from "./contexts/ThemeContext";
import ThemeBackground from "../components/ThemeBackground";
import { SmoothScrollProvider } from "../components/providers/SmoothScrollProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZepraBrowser | The Next-Gen Engine",
  description: "A high-performance, community-driven browser engine designed from scratch.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-black text-white overflow-x-hidden`}>
        <ThemeProvider>
          <SmoothScrollProvider>
            <ThemeBackground />
            <NextTopLoader color="#3b82f6" showSpinner={false} />
            <Navbar />
            <main className="flex-grow pt-[72px] pb-[80px] md:pb-0">
              {children}
            </main>
            <MobileNav />
            <Footer />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
