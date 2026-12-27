import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display, Inter } from "next/font/google";
import { Providers } from "@/contexts/providers";
import "../app/globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BookingPopup } from "@/components/booking/booking-popup";
import { VisitCounter } from "@/components/layout/visit-counter";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kingslifeenterprises.com"),
  title: "Kings Life SARL",
  description:
    "Kings Life SARL: modern agriculture for a better tomorrow. Poultry, plantations, nurseries and farm consultancy in Yaoundé, Cameroon.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${inter.variable} antialiased`}
      >
        <Providers>
          <Navbar />

          {children}
          <Footer />
          <BookingPopup />
          <VisitCounter />
        </Providers>
      </body>
    </html>
  );
}
