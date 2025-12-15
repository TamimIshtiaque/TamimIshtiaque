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
  metadataBase: new URL('https://kazitamim.vercel.app'), // Replace with your actual domain
  title: {
    default: "Kazi Tamim | ROI-Driven UI/UX Designer & Developer",
    template: "%s | Kazi Tamim"
  },
  description: "Senior UI/UX Designer and Web Developer based in Bangladesh. Specializing in high-performance websites, 3D interactions, and conversion-focused design.",
  keywords: ["UI/UX Designer", "Web Developer", "Bangladesh", "React Developer", "Next.js Portfolio", "3D Web Design", "Framer Motion", "Kazi Tamim Ishtiaque"],
  authors: [{ name: "Kazi Tamim Ishtiaque" }],
  creator: "Kazi Tamim Ishtiaque",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kazitamim.vercel.app",
    title: "Kazi Tamim | Premier Digital Experience Designer",
    description: "Elevating brands through immersive 3D web experiences and strategic UI/UX design.",
    siteName: "Kazi Tamim Portfolio",
    images: [
      {
        url: "/og-image.jpg", // We need to ensure this image exists or use a placeholder
        width: 1200,
        height: 630,
        alt: "Kazi Tamim Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kazi Tamim | UI/UX Designer & Developer",
    description: "Check out my latest 3D web work and case studies.",
    images: ["/og-image.jpg"], // Same image
    creator: "@kazitamim", // Optional: Add if user has handle
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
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
