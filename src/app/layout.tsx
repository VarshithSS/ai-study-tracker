import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Study Tracker",
  description: "Track your study progress",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}