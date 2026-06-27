import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Satheesh Siva | QA Automation Engineer",
  description: "I build scalable automation frameworks, modern testing solutions, and AI-powered workflows to deliver reliable, high-quality software.",
  keywords: ["Satheesh Siva", "QA Automation Engineer", "Playwright Expert", "AI Enthusiast", "Tech Content Creator", "TypeScript", "Portfolio"],
  openGraph: {
    title: "Satheesh Siva | QA Automation Engineer",
    description: "I build scalable automation frameworks, modern testing solutions, and AI-powered workflows.",
    url: "https://satheeshsiva.dev", // Using a placeholder, user can update
    siteName: "Satheesh Siva Portfolio",
    images: [
      {
        url: "/images/og-image.jpg", // Placeholder for OG image
        width: 1200,
        height: 630,
        alt: "Satheesh Siva - QA Automation Engineer",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Satheesh Siva | QA Automation Engineer",
    description: "I build scalable automation frameworks, modern testing solutions, and AI-powered workflows.",
    images: ["/images/og-image.jpg"],
  },
  alternates: {
    canonical: "https://satheeshsiva.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${firaCode.variable} scroll-smooth dark`}>
      <body className="antialiased min-h-screen bg-background text-white selection:bg-primary/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
