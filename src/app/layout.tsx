import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { Black_Ops_One, Fira_Sans } from 'next/font/google'; 
import AOSInit from "./AOSInit";
import { cn } from "@/src/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const blackOps = Black_Ops_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-blackops',
  preload: false,
});

const firaSans = Fira_Sans({
  weight: ['100', '400', '700'],
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-firasans',
  preload: false,
});

export const metadata: Metadata = {
  title: "Ibnu Zaidan Akbar - Full-Stack Developer & AI Engineer",
  description: "Personal portfolio of Ibnu Zaidan Akbar, an Informatics Engineering student at Universitas Padjadjaran building web applications, AI solutions, and IoT systems.",
  authors: [ { name: "Ibnu Zaidan Akbar" }, ],
  openGraph: {
    title: "Ibnu Zaidan Akbar - Portfolio",
    description: "Explore my experience and projects in full-stack development, artificial intelligence, and IoT.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={cn("font-sans", inter.variable)}>
      <body className={`${geistSans.variable} ${geistMono.variable} ${blackOps.variable} ${firaSans.variable} antialiased`}>
        <AOSInit />
        {children}
      </body>
    </html>
  );
}
