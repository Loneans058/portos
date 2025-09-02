import { Geist, Geist_Mono } from "next/font/google";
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
  title: "John Doe - Full-Stack Developer & Designer",
  description: "Professional portfolio of John Doe - Full-Stack Developer specializing in React, Node.js, and modern web technologies. Creating exceptional digital experiences through innovative code and elegant design.",
  keywords: "Full-Stack Developer, React Developer, Node.js, JavaScript, Web Development, UI/UX Design, Portfolio",
  authors: [{ name: "John Doe" }],
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#667eea",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://johndoe-portfolio.com",
    title: "John Doe - Full-Stack Developer & Designer",
    description: "Professional portfolio showcasing modern web development projects and expertise in full-stack technologies.",
    siteName: "John Doe Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "John Doe Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@johndoe",
    creator: "@johndoe",
    title: "John Doe - Full-Stack Developer & Designer",
    description: "Professional portfolio showcasing modern web development projects and expertise in full-stack technologies.",
    images: ["/twitter-image.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white dark:bg-gray-900 text-gray-900 dark:text-white overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
