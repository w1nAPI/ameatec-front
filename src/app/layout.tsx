import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import FloatingQuestionButton from "@/components/QuestionForm/FloatingQuestionButton";
import { Suspense } from 'react';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ameatec — профессиональные решения для пищевого производства",
  description:
    "Ameatec — поставщик комплектующих для пищевого оборудования: слайсерные ножи, термоголовки, заточные станки и расходные материалы. Удобный каталог с фильтрацией по брендам и категориям.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Suspense fallback={null}>
          <Header />
        </Suspense>
        {children}
        <FloatingQuestionButton></FloatingQuestionButton>
        <Footer />
      </body>
    </html>
  );
}
