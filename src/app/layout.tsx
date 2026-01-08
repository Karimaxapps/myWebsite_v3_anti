import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Karim Lazaar | Premium Digital Experiences",
  description: "Product Designer & Full-stack Developer specializing in building premium digital products.",
};

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import StyledJsxRegistry from "./registry";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} min-h-screen bg-background text-foreground antialiased selection:bg-primary/20`}
      >
        <StyledJsxRegistry>
          <div className="relative flex flex-col min-h-screen">
            <Navbar />
            <div className="flex-grow">
              {children}
            </div>
            <Footer />
          </div>
        </StyledJsxRegistry>
      </body>
    </html>
  );
}
