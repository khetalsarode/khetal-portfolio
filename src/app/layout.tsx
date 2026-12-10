import type { Metadata } from "next";
import { IBM_Plex_Sans, JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Khetal Sarode — Python Developer",
  description:
    "Professional portfolio of Khetal Sarode, Python Developer in Mumbai specializing in Flask, Django, React, MySQL, and data automation.",
  icons: {
    icon: [{ url: "/ks-logo.svg", type: "image/svg+xml" }],
    apple: [{ url: "/ks-logo.svg" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${plexSans.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-hidden bg-[#0a1017] text-white">
        {children}
      </body>
    </html>
  );
}
