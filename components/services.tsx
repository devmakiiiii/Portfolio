import {
  Layout,
  ShoppingCart,
  Landmark,
  Sparkles,
  Wrench,
  ExternalLink,
} from "lucide-react"

const services = [
  {
    icon: Layout,
    title: "Custom Web Applications",
    description:
      "Responsive, production-ready web apps built to solve real business problems — from idea to launch and beyond.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    link: "https://lingkod-bayan.vercel.app",
  },
  {
    icon: ShoppingCart,
    title: "Inventory & E-Commerce Systems",
    description:
      "Manage stock, track transactions, and surface product performance with clean, intuitive dashboards.",
    tags: ["Nuxt", "Vue", "Prisma", "PostgreSQL"],
    link: "https://github.com/DevMakiii/Drip-Fit-Co.",
  },
  {
    icon: Landmark,
    title: "Public & Civic Service Portals",
    description:
      "Portal systems for organizations and local governments: residents submit requests, file complaints, and track status.",
    tags: ["Next.js", "React", "Supabase", "Admin dashboard"],
    link: "https://lingkod-bayan.vercel.app",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Features",
    description:
      "Summarization, OCR, smart search, and automation that make your product feel smarter and faster.",
    tags: ["Next.js", "Node.js", "Google Gemini", "OCR"],
    link: "https://github.com/DevMakiii/SmartScribe",
  },
  {
    icon: Wrench,
    title: "Optimization & Maintenance",
    description:
      "Keep your site fast, accessible, and secure — performance tuning, bug fixes, and ongoing support.",
    tags: ["Next.js", "Performance", "Accessibility"],
  },
]

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50"
      data-reveal
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="text-sm font-mono text-accent mb-2">Services</p>
          <h2 className="text-4xl font-bold">What I do for clients</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mt-3">
            End-to-end web solutions tailored to your goals — from concept to launch
            and beyond.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <article
              key={service.title}
              className="group flex gap-4 p-5 rounded-xl border border-border bg-background hover:border-accent transition-colors"
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 transition-colors group-hover:bg-accent/10">
                <service.icon size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 bg-primary/10 text-primary rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {service.link && (
                  <a
                    href={service.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-primary hover:text-accent transition-colors"
                  >
                    View project
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
