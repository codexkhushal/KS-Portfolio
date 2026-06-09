import type { Metadata } from "next";
import { Press_Start_2P, Inter } from "next/font/google";
import "./globals.css";

const pressStart = Press_Start_2P({
  weight: "400",
  variable: "--font-press-start",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Khushal Sharma | Full Stack Software Engineer (SDE)",
  description: "Highly interactive retro game-inspired portfolio of Khushal Sharma, a Full Stack SDE specializing in React.js, Spring Boot, Java, and scalable system architectures.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${pressStart.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#f8f8f8] text-[#1a1a1a] font-sans antialiased overflow-x-hidden selection:bg-[#d5a6ff] selection:text-black">
        {children}
      </body>
    </html>
  );
}
