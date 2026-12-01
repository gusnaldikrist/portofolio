import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { ToastProvider } from "@/components/ToastProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gusnaldi Kristiadi Syah — Pustakawan & Tech Enthusiast",
  description:
    "Portofolio tata kelola perpustakaan end-to-end, repositori digital SUAKA, otomasi SLiMS, dan publikasi bibliometrik.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased text-[#0F172A]">
        <ToastProvider>
          <AmbientBackdrop />
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
