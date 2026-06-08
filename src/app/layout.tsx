import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Muhammad Rizwan | Premium Software Engineer Portfolio",
  description:
    "Expert Full Stack Web Developer specializing in MERN Stack, Next.js, NestJS, React.js, PostgreSQL, Mobile App Development, and Business AI Automation workflows.",
  keywords: [
    "Muhammad Rizwan",
    "Software Engineer",
    "Full Stack Developer",
    "MERN Stack",
    "Next.js",
    "NestJS",
    "React Developer",
    "n8n Workflows",
    "AI Automation",
    "Lahore Developer",
  ],
  authors: [{ name: "Muhammad Rizwan" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} scroll-smooth`}>
      <body className="antialiased min-h-screen flex flex-col bg-[#050510] text-[#e8e8f0]">
        {children}
      </body>
    </html>
  );
}
