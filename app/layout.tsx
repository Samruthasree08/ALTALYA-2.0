import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";

import "./globals.css";

import SmoothScroll from "@/components/animations/smooth-scroll";

import Navbar from "@/components/layout/Navbar";

import {
  AuthProvider,
} from "@/components/auth/AuthProvider";

import AuthModalWrapper
from "@/components/auth/AuthModalWrapper";

import Chatbot from "@/components/chatbot/Chatbot";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  title: "Altalya",
  description: "AI-focused tech training platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={spaceGrotesk.variable}>

        <AuthProvider>

          <AuthModalWrapper />

          <SmoothScroll />

          <Navbar />

          {children}

          <Chatbot />

        </AuthProvider>

      </body>
    </html>
    
  );
}
