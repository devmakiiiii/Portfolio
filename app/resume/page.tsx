import type { Metadata } from "next"
import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import PrintButton from "@/components/print-button"
import { contactLinks, resumeProjects, skillGroups } from "@/lib/resume-data"

const siteUrl = "https://portfolio-palomares.vercel.app"

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Marc Angelo N. Palomares — full-stack developer building responsive, production-ready web applications and business tools with Next.js, Nuxt, TypeScript, and Tailwind CSS.",
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: `${siteUrl}/resume`,
    siteName: "Marc Angelo N. Palomares — Portfolio",
    title: "Resume | Marc Angelo N. Palomares — Full-Stack Developer",
    description:
      "Full-stack developer specializing in Next.js, Nuxt, TypeScript, and Tailwind CSS. Open to freelance and contract projects.",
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
    title: "Resume | Marc Angelo N. Palomares — Full-Stack Developer",
    description:
      "Full-stack developer specializing in Next.js, Nuxt, TypeScript, and Tailwind CSS. Open to freelance and contract projects.",
    images: ["/portfolio.png"],
  },
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="py-6 border-b border-border last:border-b-0 last:pb-0">
      <h2 className="text-xs font-mono uppercase tracking-widest text-accent mb-3">{title}</h2>
      {children}
    </section>
  )
}

export default function ResumePage() {
  return (
    <main id="main-content" className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 no-print">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            Back to portfolio
          </Link>
          <PrintButton />
        </div>

        <article className="bg-background border border-border rounded-xl p-6 sm:p-10">
          <header className="pb-6 mb-2 border-b border-border">
            <h1 className="text-3xl sm:text-4xl font-bold">Marc Angelo N. Palomares</h1>
            <p className="text-lg text-accent font-medium mt-1">Full-Stack Developer</p>
            <div className="flex flex-wrap gap-x-5 gap-y-1 mt-4 text-sm text-muted-foreground">
              {contactLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </header>

          <Section title="Summary">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Computer Science student at Gordon College specializing in full-stack web development. I build responsive,
              production-ready applications and business tools — custom web apps, dashboards, and civic portals — with a
              focus on clean code, good user experience, and practical results. Currently open to freelance and contract
              projects.
            </p>
          </Section>

          <Section title="Skills">
            <dl className="space-y-2 text-sm">
              {skillGroups.map((group) => (
                <div key={group.label} className="sm:flex sm:gap-4">
                  <dt className="sm:w-28 shrink-0 font-medium">{group.label}</dt>
                  <dd className="text-muted-foreground">{group.items}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section title="Selected Projects">
            <div className="space-y-5">
              {resumeProjects.map((project) => (
                <div key={project.name}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="font-semibold">{project.name}</h3>
                    <div className="flex gap-3 text-xs text-muted-foreground">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-foreground transition-colors"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{project.description}</p>
                  <p className="text-xs text-muted-foreground/80 mt-1">{project.tech}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Education">
            <h3 className="font-semibold">Gordon College</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Bachelor of Science in Computer Science — in progress
            </p>
          </Section>

          <Section title="Services">
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>Custom web applications and business tools</li>
              <li>Inventory, e-commerce, and dashboard systems</li>
              <li>Public and civic service portals</li>
              <li>AI-powered features (summarization, OCR)</li>
              <li>Performance optimization and maintenance</li>
            </ul>
          </Section>
        </article>
      </div>
    </main>
  )
}