import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Newsflow",
  description: "Multilingual articles with affiliate ad placements",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
