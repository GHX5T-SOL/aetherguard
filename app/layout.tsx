import type { Metadata } from "next";
import { Orbitron, Exo_2, Inter } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const exo2 = Exo_2({
  variable: "--font-subheading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AetherGuard Labs | Defending Web3 in the Age of AI",
  description: "AetherGuard Labs makes Web3 safe for developers and consumers by anticipating AI-enabled threats through deep research, offensive intelligence, and user-centric tooling.",
  keywords: ["Web3 security", "blockchain security", "smart contract audit", "AI cybersecurity", "crypto security"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${orbitron.variable} ${exo2.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
