import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://najeeb-ulla.vercel.app"),
  title: "Najeeb Yusuf | Full Stack Developer & AI Engineer",
  description:
    "Najeeb Yusuf builds production-ready web systems, AI workflows, and clear interfaces.",
  applicationName: "Najeeb Yusuf Portfolio",
  authors: [{ name: "Najeeb Yusuf", url: "https://najeeb-ulla.vercel.app" }],
  creator: "Najeeb Yusuf",
  publisher: "Najeeb Yusuf",
  keywords: [
    "Najeeb Yusuf",
    "AI engineer",
    "full-stack developer",
    "Next.js developer",
    "Python developer",
    "AI systems",
  ],
  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Najeeb Yusuf | Full Stack Developer & AI Engineer",
    description:
      "Production-ready web systems, AI workflows, and clear interfaces for real-world problems.",
    type: "website",
    url: "https://najeeb-ulla.vercel.app",
    siteName: "Najeeb Yusuf Portfolio",
    locale: "en_NG",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Najeeb Yusuf, AI Engineer and Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Najeeb Yusuf | Full Stack Developer & AI Engineer",
    description:
      "Production-ready web systems, AI workflows, and clear interfaces for real-world problems.",
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
