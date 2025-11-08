import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Squad Busters Guide - دليل سكواد باسترز",
  description: "Complete beginner's guide for Squad Busters game - دليل كامل للمبتدئين في لعبة سكواد باسترز",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}
