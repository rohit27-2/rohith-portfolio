import type { Metadata, Viewport } from "next";
import en from "../messages/en.json";
import "./globals.css";

export const metadata: Metadata = {
  title: en.meta.title,
  description: en.meta.description,
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

// The portfolio template loads its own fonts (DM Serif Display, Caveat, Poppins).
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
