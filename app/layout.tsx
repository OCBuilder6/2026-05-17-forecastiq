import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ForecastIQ — SaaS Revenue Intelligence",
  description:
    "Model your ARR growth, simulate scenarios, and make data-driven decisions. The forecasting platform built for SaaS founders and CFOs.",
  openGraph: {
    title: "ForecastIQ — SaaS Revenue Intelligence",
    description: "Model your ARR growth, simulate scenarios, and make data-driven decisions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
