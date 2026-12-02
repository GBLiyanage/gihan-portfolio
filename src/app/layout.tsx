import type { Metadata } from "next";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${portfolioData.personal.name} — QA Automation Engineer, SDET & Software Developer`,
  description: portfolioData.personal.subheadline,
  keywords: [
    "Gihan Liyanage",
    "QA Automation Engineer",
    "SDET",
    "Software Engineer",
    "Full-Stack Developer",
    "Selenium WebDriver",
    "Appium",
    "TestNG",
    "TypeScript",
    "React",
    "Node.js",
    "Portfolio",
  ],
  openGraph: {
    title: `${portfolioData.personal.name} — QA Automation Engineer & Software Developer`,
    description: portfolioData.personal.subheadline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#06080d] text-slate-100 antialiased selection:bg-emerald-500/30 selection:text-emerald-100">
        {children}
      </body>
    </html>
  );
}
