import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const grotesk = Inter({ variable: "--font-grotesk", subsets: ["latin"] });
const code = JetBrains_Mono({ variable: "--font-code", subsets: ["latin"] });

// Fixed on purpose: Vercel's own variable can point at a domain that isn't set up yet.
const siteUrl = "https://athul-babu-teeyancheri-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Athul Babu Teeyancheri | Full Stack Developer",
  description:
    "Portfolio of Athul Babu Teeyancheri, a Full Stack Software Developer (React, Node.js, Ruby on Rails) based in Ontario, Canada.",
  openGraph: {
    title: "Athul Babu Teeyancheri | Full Stack Developer",
    description: "React, Node.js and Rails developer based in Ontario, Canada.",
    images: ["/media/og.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${grotesk.variable} ${code.variable} antialiased`}>
      <body className="min-h-svh font-sans">{children}</body>
    </html>
  );
}
