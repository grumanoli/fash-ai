import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fash.Studio | #1 AI Platform for Fashion Visuals",
  description: "Used by 5,000+ fashion brands to create model photos & videos — without photoshoots",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-charcoal antialiased">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
