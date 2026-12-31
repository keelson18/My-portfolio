import type React from "react"
import type { Metadata } from "next"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  display: "swap",
  weight: "100 900",
})

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  display: "swap",
  weight: "100 900",
})

const siteUrl = "https://v0-web-developer-portfolio-black.vercel.app"
const pageTitle = "Keelson Maxwell | Software Developer"
const pageDescription =
  "Keelson Maxwell is a Computer Science student and software developer building practical web applications and digital products."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pageTitle,
    template: "%s | Keelson Maxwell",
  },
  description: pageDescription,
  applicationName: "Keelson Maxwell Portfolio",
  keywords: ["Keelson Maxwell", "software developer", "web developer", "Computer Science", "Next.js", "Laravel", "TypeScript"],
  authors: [{ name: "Keelson Maxwell" }],
  creator: "Keelson Maxwell",
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: siteUrl,
    siteName: "Keelson Maxwell Portfolio",
    type: "website",
    images: [{ url: "/keelson.jpg", alt: "Keelson Maxwell" }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/keelson.jpg"],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth`}>
      <body className="bg-background font-sans text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100"
        >
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
