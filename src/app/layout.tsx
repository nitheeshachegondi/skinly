import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Skinly — Find what actually works for your skin",
  description:
    "Tell Skinly what's going on with your skin or hair, and get matched to real products with full ingredient transparency and price-drop alerts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <CartProvider>
          <Nav />
          <main className="flex-1">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
