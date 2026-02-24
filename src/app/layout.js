// src/app/layout.js
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Load Google Fonts
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "DC - Network and Data Solutions",
  description: "Professional Next.js Application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`antialiased ${inter.variable} ${spaceGrotesk.variable} font-primary scroll-smooth relative`}
      >
        {/* Fixed Hero Background */}
        <div
          className="fixed inset-0 bg-cover bg-center -z-10"
          style={{ backgroundImage: "url('/hero-bg.jpg')" }}
        ></div>

        {/* Optional overlay */}
        <div className="fixed inset-0 bg-black/10 -z-5"></div>

        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}