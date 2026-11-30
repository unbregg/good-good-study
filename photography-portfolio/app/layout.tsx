import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
import "./portfolio.css"

const bodyFont = localFont({
  src: [
    {
      path: "../public/fonts/dm-sans-regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/dm-sans-medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/dm-sans-semibold.ttf",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-body",
  display: "swap",
})

const displayFont = localFont({
  src: [
    {
      path: "../public/fonts/instrument-serif-regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/instrument-serif-italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-display",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Qixiong Zhang — Photography",
  description:
    "People, places, and the in-between. Explore selected photographs by Qixiong Zhang and get in touch about portraits and creative projects.",
  openGraph: {
    title: "Qixiong Zhang — Photography",
    description: "Photographs for the things you want to remember.",
    type: "website",
    locale: "en_US",
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>{children}</body>
    </html>
  )
}
