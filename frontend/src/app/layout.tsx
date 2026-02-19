import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ashiana Landbase | Premium Real Estate Properties in India",
  description: "Discover premium residential and commercial properties across India. Buy, sell, or rent your dream property with Ashiana Landbase - Your trusted real estate partner.",
  keywords: "real estate, property, buy property, rent property, flats, houses, villas, farmhouse, land, India, Gurgaon, Delhi, Mumbai",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
