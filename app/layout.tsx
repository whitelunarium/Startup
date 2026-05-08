import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Noir Atelier",
  description: "Editorial e-commerce landing page built with Next.js 15, Tailwind CSS, and Framer Motion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-canvas font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
