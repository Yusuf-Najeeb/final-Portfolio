import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yusuf Najeeb | Full Stack Developer & AI Engineer",
  description:
    "Yusuf Najeeb builds production-ready web systems, AI workflows, and clear interfaces.",
  openGraph: {
    title: "Yusuf Najeeb | Full Stack Developer & AI Engineer",
    description: "Serious software for real-world problems.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
