import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import About from "@/components/about"
import Projects from "@/components/projects"
import Skills from "@/components/skills"
import Services from "@/components/services"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import ScrollReveal from "@/components/scroll-reveal"

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen bg-background">
      <ScrollReveal />
      <Navigation />
      <Hero />
      <Services />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </main>
  )
}
