import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50" data-reveal>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-mono text-accent mb-2">About Me</p>
              <h2 className="text-4xl font-bold">Turning ideas into clean, working web products</h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a Computer Science student at Gordon College specializing in full-stack web development. I build responsive, production-ready applications and business tools - with a focus on clean code, good user experience, and practical results.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My work spans custom web apps, dashboards, and civic portals. I'm currently open to freelance and contract projects - if you have something in mind, I'd love to hear about it.
            </p>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-border rounded-lg hover:bg-muted transition-colors font-medium text-sm"
            >
              View my resume
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-background border border-border rounded-lg p-6 hover:border-accent transition-colors">
              <div className="text-3xl font-bold text-accent mb-2">5+</div>
              <p className="text-sm text-muted-foreground">Projects Completed</p>
            </div>
            <div className="bg-background border border-border rounded-lg p-6 hover:border-accent transition-colors">
              <div className="text-3xl font-bold text-accent mb-2">20+</div>
              <p className="text-sm text-muted-foreground">Technologies Used</p>
            </div>
            <div className="bg-background border border-border rounded-lg p-6 hover:border-accent transition-colors">
              <div className="text-3xl font-bold text-accent mb-2">100%</div>
              <p className="text-sm text-muted-foreground">Responsive Design</p>
            </div>
            <div className="bg-background border border-border rounded-lg p-6 hover:border-accent transition-colors">
              <div className="text-3xl font-bold text-accent mb-2">CS</div>
              <p className="text-sm text-muted-foreground">Gordon College</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
