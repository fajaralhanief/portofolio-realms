import type { Metadata } from "next";
import {
  Cinzel,
  Barlow_Condensed,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SoundProvider } from "@/components/providers/SoundProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammad Fajar Alhanief, S.Kom — Fullstack Software Engineer",
  description:
    "Interactive living concept-art portfolio of Muhammad Fajar Alhanief, S.Kom — Fullstack Software Engineer specializing in Enterprise Billing, Maritime Logistics, React, TypeScript, NestJS, .NET, and SQL Architecture.",
  keywords: [
    "Muhammad Fajar Alhanief",
    "Fullstack Software Engineer",
    "Enterprise Billing",
    "React",
    "TypeScript",
    "NestJS",
    "Node.js",
    "GraphQL",
    ".NET",
    "SQL",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${barlowCondensed.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-white text-[#0B0C10] selection:bg-[#E02B20] selection:text-white">
        <SoundProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </SoundProvider>
      </body>
    </html>
  );
}
