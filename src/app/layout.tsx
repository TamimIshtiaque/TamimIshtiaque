import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google"; // Correct import
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParallaxBackground from "@/components/ParallaxBackground";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Kazi Tamim | UI/UX Designer",
  description: "Personal Portfolio of Kazi Tamim Ishtiaque",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${playfair.variable} font-sans antialiased bg-[#0D0D0D] text-white overflow-x-hidden`}
        suppressHydrationWarning
      >
        <ParallaxBackground />
        <div className="relative z-10">
          <Navbar />
          <main className="min-h-screen pt-24 pb-20">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
