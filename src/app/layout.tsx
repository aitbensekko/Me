import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lahcen - Next.js & React Developer | Professional Web Developer",
  description: "Lahcen Ait bensekkour - Professional Next.js & React Developer specializing in building fast, modern, and beautiful websites.",
  keywords: "Next.js developer, React developer, web development, frontend developer, SEO optimization, responsive design",
  authors: [{ name: "Lahcen Ait bensekkour" }],
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>💻</text></svg>',
  }
};

import CustomCursor from "../components/CustomCursor";
import NoiseOverlay from "../components/NoiseOverlay";
import ScrollProgress from "../components/ScrollProgress";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <CustomCursor />
        <NoiseOverlay />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
