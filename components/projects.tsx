import Link from "next/link"
import Image from "next/image"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "SmartScribe",
    description:
      "A modern, responsive note-taking app with AI-powered summarization and OCR capabilities for enhanced learning and productivity.",
    tags: ["Vue.js", "Pinia", "PHP", "Node.js", "Tailwind CSS", "TypeScript", "Express.js", "SupaBase", "Google Gemini API", "Tesseract.js"],
    image: "/smartscribe.png",
    liveUrl: "#",
    githubUrl: "https://github.com/DevMakiii/SmartScribe",
  },
  {
    id: 2,
    title: "Drip Fit Co.",
    description:
      "An inventory management system with stock in/out transactions, item and category CRUD operations, and visual analytics for inventory health and trends.",
    tags: ["Nuxt.js", "Vue.js", "Prisma", "Tailwind CSS", "PostgreSQL", "TypeScript", "Node.js"],
    image: "/dripfitco.png",
    liveUrl: "#",
    githubUrl: "https://github.com/DevMakiii/Drip-Fit-Co.",
    status: "active",
  },
  {
    id: 6,
    title: "LingkodBayan",
    description:
      "A Next.js civic services portal for Barangay Barretto, letting residents submit service requests, file complaints, track submissions, and read announcements, with an admin dashboard for managing residents, requests, and reports.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "shadcn/ui"],
    image: "/lingkodbayan.png",
    liveUrl: "https://lingkod-bayan.vercel.app",
    githubUrl: "https://github.com/devmakiiiii/LingkodBayan",
    status: "active",
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8" data-reveal>
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="text-sm font-mono text-accent mb-2">Featured Work</p>
          <h2 className="text-4xl font-bold mb-4">Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            A selection of projects that showcase my skills in full-stack development and UI/UX design.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card border border-border rounded-lg overflow-hidden hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/10"
            >
              <div className="relative h-48 overflow-hidden bg-muted">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                {project.liveUrl === "#" && (
                  <p className="text-xs text-muted-foreground/70 mt-1">No longer actively maintained</p>
                )}

                <div className="flex gap-3 pt-4 border-t border-border">
                  {project.status === "archived" ? (
                    <span className="flex-1 inline-flex items-center gap-2 px-4 py-2 bg-muted text-muted-foreground rounded-md text-sm font-medium">
                      Archived
                    </span>
                  ) : project.liveUrl !== "#" ? (
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-accent hover:text-accent-foreground transition-all text-sm font-medium"
                    >
                      Live Site
                      <ExternalLink size={16} />
                    </Link>
                  ) : null}
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 px-4 py-2 border border-border rounded hover:bg-muted transition-colors text-sm font-medium ${
                      project.status === "archived" ? "w-full" : "flex-1"
                    }`}
                  >
                    Code
                    <Github size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
