import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PL Manager Pro",
  description: "Premier League Football Manager - Build your dream squad",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
