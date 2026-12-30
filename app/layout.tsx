import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { MobileNav } from "../components/layout/MobileNav";
import NextTopLoader from 'nextjs-toploader';
import { ThemeProvider } from "./contexts/ThemeContext";
import ThemeBackground from "../components/ThemeBackground";
import { SmoothScrollProvider } from "../components/providers/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "Zepra Browser",
  description: "A web browser for Linux with its own engine, made by Ketivee.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body suppressHydrationWarning className="antialiased min-h-screen flex flex-col bg-night text-white overflow-x-hidden">
        <ThemeProvider>
          <SmoothScrollProvider>
            <ThemeBackground />
            <NextTopLoader color="#ff9ad8" showSpinner={false} />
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
