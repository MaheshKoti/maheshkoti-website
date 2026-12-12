
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Mahesh Koti | Java Backend Engineer",
    template: "%s | Mahesh Koti",
  },
  description:
    "Mahesh Koti - Software Engineer with 10+ years of experience in Java, Spring Boot, Microservices, Cloud Technologies and Software Architecture.",
  keywords: [
    "Mahesh Koti",
    "Java Backend Engineer",
    "Java Developer",
    "Spring Boot",
    "Microservices",
    "Software Architecture",
  ],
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
        {children}
      </body>
    </html>
  );
}
