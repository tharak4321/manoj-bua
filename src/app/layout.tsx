import "./globals.css";
import React from "react";

export const metadata = {
  title: "Manoj BUA Estimator",
  description: "Built-up Area calculator with detailed breakdown"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
