import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Nav from "@/components/Nav";
import PendoInitializer from "@/components/PendoInitializer";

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
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function(apiKey){
    (function(p,e,n,d,o){var v,w,x,y,z;o=p[d]=p[d]||{};o._q=o._q||[];
    v=['initialize','identify','updateOptions','pageLoad','track','trackAgent'];for(w=0,x=v.length;w<x;++w)(function(m){
    o[m]=o[m]||function(){o._q[m===v[0]?'unshift':'push']([m].concat([].slice.call(arguments,0)));};})(v[w]);
    y=e.createElement(n);y.async=!0;y.src='https://cdn.pendo.io/agent/static/'+apiKey+'/pendo.js';
    z=e.getElementsByTagName(n)[0];z.parentNode.insertBefore(y,z);})(window,document,'script','pendo');
})('ff1dacbf-cb9d-4fff-b649-c7b78d2c7c56');
`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <PendoInitializer />
        <CartProvider>
          <Nav />
          <main className="flex-1">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
