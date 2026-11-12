import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" })

const siteUrl = "https://portfolio-palomares.vercel.app"

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Marc Angelo N. Palomares",
  url: siteUrl,
  email: "mailto:dev.palomares@gmail.com",
  jobTitle: "Full-Stack Developer",
  description:
    "Full-stack developer building responsive, production-ready web applications and business tools with Next.js, Nuxt, TypeScript, and Tailwind CSS.",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Gordon College",
  },
  sameAs: ["https://github.com/devmakiiiii", "https://www.linkedin.com/in/marcpalomares-dev"],
  knowsAbout: [
    "Next.js",
    "Nuxt",
    "React",
    "Vue.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "PHP",
    "PostgreSQL",
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Marc Angelo N. Palomares — Full-Stack Developer",
    template: "%s | Marc Angelo N. Palomares",
  },
  description:
    "Marc Angelo N. Palomares builds responsive, production-ready web apps and business tools with Next.js, Nuxt, TypeScript, and Tailwind CSS.",
  keywords: [
    "Marc Angelo Palomares",
    "portfolio",
    "full-stack developer",
    "web developer",
    "freelance web developer",
    "web applications",
    "business tools",
    "Next.js developer",
    "Nuxt developer",
    "TypeScript developer",
    "Gordon College",
    "Computer Science",
  ],
  authors: [{ name: "Marc Angelo N. Palomares", url: siteUrl }],
  creator: "Marc Angelo N. Palomares",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Marc Angelo N. Palomares — Portfolio",
    title: "Marc Angelo N. Palomares — Full-Stack Developer",
    description:
      "Custom web applications and business tools that get things done — responsive, production-ready builds with Next.js, Nuxt, TypeScript, and Tailwind CSS.",
    images: [
      {
        url: "/portfolio.png",
        width: 1654,
        height: 1297,
        alt: "Marc Angelo N. Palomares — Full-Stack Developer portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marc Angelo N. Palomares — Full-Stack Developer",
    description:
      "Custom web applications and business tools that get things done — built with Next.js, Nuxt, TypeScript, and Tailwind CSS.",
    images: ["/portfolio.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent focus:text-accent-foreground focus:rounded-lg focus:text-sm focus:font-medium"
          >
            Skip to main content
          </a>
          {children}
          <Analytics />
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  )
}
