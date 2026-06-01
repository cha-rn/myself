"use client"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Avatar */}
        <div className="mb-8 relative inline-block">
          <div className="w-40 h-40 md:w-56 md:h-56 rounded-full bg-gradient-to-br from-primary via-secondary to-accent p-1 animate-pulse">
            <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
              <div className="text-6xl md:text-8xl">
                <svg viewBox="0 0 100 100" className="w-32 h-32 md:w-44 md:h-44">
                  <circle cx="50" cy="40" r="25" fill="rgb(255, 218, 185)" />
                  <circle cx="42" cy="36" r="3" fill="rgb(80, 60, 60)" />
                  <circle cx="58" cy="36" r="3" fill="rgb(80, 60, 60)" />
                  <ellipse cx="42" cy="37" rx="1" ry="0.5" fill="white" />
                  <ellipse cx="58" cy="37" rx="1" ry="0.5" fill="white" />
                  <path d="M45 45 Q50 50 55 45" stroke="rgb(200, 100, 100)" strokeWidth="2" fill="none" strokeLinecap="round" />
                  <ellipse cx="35" cy="42" rx="5" ry="3" fill="rgb(255, 182, 193)" opacity="0.6" />
                  <ellipse cx="65" cy="42" rx="5" ry="3" fill="rgb(255, 182, 193)" opacity="0.6" />
                  <ellipse cx="50" cy="15" rx="30" ry="10" fill="rgb(100, 80, 60)" />
                  <path d="M25 20 Q30 5 50 8 Q70 5 75 20" fill="rgb(100, 80, 60)" />
                  <rect x="30" y="60" width="40" height="35" rx="5" fill="rgb(255, 182, 220)" />
                  <circle cx="40" cy="75" r="3" fill="rgb(255, 255, 200)" />
                  <circle cx="50" cy="75" r="3" fill="rgb(255, 255, 200)" />
                  <circle cx="60" cy="75" r="3" fill="rgb(255, 255, 200)" />
                </svg>
              </div>
            </div>
          </div>
          
          {/* Decorative hearts */}
          <div className="absolute -top-2 -right-2 animate-bounce">
            <svg viewBox="0 0 24 24" fill="rgb(255, 182, 193)" className="w-8 h-8">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </div>
          <div className="absolute -bottom-1 -left-4 animate-bounce" style={{ animationDelay: "0.5s" }}>
            <svg viewBox="0 0 24 24" fill="rgb(200, 230, 255)" className="w-6 h-6">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
        </div>

        {/* Name */}
        <h1 className="font-serif text-5xl md:text-7xl text-foreground mb-4 tracking-wide">
          Sakura!!!
        </h1>
        
        {/* Tagline */}
        <p className="text-xl md:text-2xl text-primary mb-6 font-medium">
          Creative Designer & Dreamer
        </p>
        
        {/* Bio */}
        <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed text-lg mb-8">
          {"Hello! I'm a creative soul who loves bringing ideas to life through design. "}
          {"Every day is a new adventure filled with colors, creativity, and cute things!"}
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <a 
            href="#about"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:scale-105 transition-transform shadow-lg hover:shadow-xl"
          >
            About Me
          </a>
          <a 
            href="#contact"
            className="px-8 py-3 bg-card border-2 border-primary text-primary rounded-full font-medium hover:scale-105 transition-transform hover:bg-primary hover:text-primary-foreground"
          >
            Say Hello
          </a>
        </div>
      </div>
    </section>
  )
}
