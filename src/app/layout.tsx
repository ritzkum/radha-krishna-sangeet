import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "राधा कृष्ण संगीत | Divine Bhajans & Kirtans",
  description: "Listen to divine bhajans from Indresh Upadhyay, Radhika Das, Krishna Das, Chitra Vichitra Ji and more. Soul-stirring music dedicated to Shree Radha and Shree Krishna.",
  keywords: "Radha Krishna, bhajans, kirtan, Indresh Upadhyay, Radhika Das, Krishna Das, Chitra Vichitra, devotional music, spiritual",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
