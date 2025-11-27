import type { Metadata } from "next";
import "./globals.css";

import { Inter, Space_Grotesk, Oswald } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

export const metadata: Metadata = {
  title: "SoulWare OS",
  description: "Quack for Courage Diagnostic",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`
          ${inter.variable}
          ${spaceGrotesk.variable}
          ${oswald.variable}
          antialiased
          text-[var(--text-primary)]
          bg-[var(--cream-bg)]
        `}
      >
        {children}
      </body>
    </html>
  );
}
