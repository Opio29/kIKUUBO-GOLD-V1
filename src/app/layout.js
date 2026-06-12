// src/app/layout.js
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "../context/Providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Kikuubo Gold — Uganda's Hidden Treasure",
  description: "Discover Kampala's finest boutique thrifting marketplace. Quality Grade A second-hand clothing, sneakers, jackets, and accessories from Kikuubo Market.",
  icons: {
    icon: '/favicon.ico',
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', margin: 0 }}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
