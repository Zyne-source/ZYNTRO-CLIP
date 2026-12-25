import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zyntro Clip — Turn long videos into short clips",
  description: "Create engaging short-form clips with Zyntro Clip."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}