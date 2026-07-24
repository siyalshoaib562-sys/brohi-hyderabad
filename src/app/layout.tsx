import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brohi Balochistan Bar B.Q & Restaurant",
  description: "Royal Balochi Charcoal Barbecue & Fine Dining",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-brand-black text-white antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}