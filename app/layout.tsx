import type { Metadata } from "next"
import { assetPath, siteUrl } from "@/lib/site"
import { Poppins } from "next/font/google"
import "../styles/globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  alternates: { canonical: `${siteUrl}/` },
  title: "Gerald's Portfolio",
  description: "NUS Computer Science student exploring software engineering, machine learning, and simulation. Internships at DSO and Zig by ComfortDelGro; projects including Kelger, SpendSnap, and Budget Tracker.",
  authors: [{ name: "Gerald Fong Shao En" }],
  icons: { icon: { url: assetPath("/images/gerald-profile.png"), type: "image/png" } },
  openGraph: { title: "Gerald Fong | Portfolio", description: "Software, simulations, and machine learning. Explore my experience and projects.", type: "website", locale: "en_SG" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}

