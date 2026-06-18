import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { CartProvider } from "@/lib/cart-store";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Vivrio — Marketplace vivriers en gros",
  description: "Le marché des produits vivriers en gros. Commandez directement auprès des grossistes et coopératives.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#1E7A4D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable}`}>
      <body className="min-h-dvh bg-[#F7F7F8] font-sans antialiased">
        <div className="mx-auto max-w-[430px] min-h-dvh bg-white relative">
          <CartProvider>
            {children}
          </CartProvider>
        </div>
      </body>
    </html>
  );
}
