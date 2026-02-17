import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Course Builder | Intelligent Course Creation",
  description: "Transform coaching insights into personalized learning journeys with AI-powered course design",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
