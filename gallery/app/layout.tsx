import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
});

const poppinsItalic = Poppins({
  subsets: ["latin"],
  weight: ["300"],
  style: "italic",
  variable: "--font-poppins-italic",
});

export const metadata: Metadata = {
  title: "Studio Cataplasma — Component Gallery",
  description: "Visual and accessibility testing gallery for @studio-cataplasma/ui.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${poppinsItalic.variable}`}>{children}</body>
    </html>
  );
}
