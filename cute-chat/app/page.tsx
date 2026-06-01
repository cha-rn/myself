import { Sparkles } from "@/components/sparkles"
import { FloatingElements } from "@/components/floating-elements"
import { HeroSection } from "@/components/hero-section"
import { SkillsSection } from "@/components/skills-section"
import { HobbiesSection } from "@/components/hobbies-section"
import { ContactSection } from "@/components/contact-section"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* Background decorations */}
      <Sparkles />
      <FloatingElements />
      
      {/* Content */}
      <div className="relative z-10">
        <HeroSection />
        
        <div id="about">
          <SkillsSection />
        </div>
        
        <HobbiesSection />
        
        <div id="contact">
          <ContactSection />
        </div>
        
        {/* Footer */}
        <footer className="py-8 text-center text-muted-foreground border-t border-border/50">
          <p className="flex items-center justify-center gap-2">
            Made with 
            <svg viewBox="0 0 24 24" fill="rgb(255, 182, 193)" className="w-5 h-5 inline animate-pulse">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            by Sakura
          </p>
          <p className="text-sm mt-2">2024 All Rights Reserved</p>
        </footer>
      </div>
    </main>
  )
}
