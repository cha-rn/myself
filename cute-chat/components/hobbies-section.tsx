"use client"

import { Card } from "@/components/ui/card"

const hobbies = [
  {
    title: "Cafe Hopping",
    description: "Finding cute cafes with yummy sweets!",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
        <path d="M2 21h18v-2H2v2zm17-9V3H3v9c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4h1c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-1zm-2 0c0 1.1-.9 2-2 2H7c-1.1 0-2-.9-2-2V5h10v7z"/>
      </svg>
    ),
  },
  {
    title: "Drawing",
    description: "Creating kawaii illustrations",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
        <path d="M7 14c-1.66 0-3 1.34-3 3 0 1.31-1.16 2-2 2 .92 1.22 2.49 2 4 2 2.21 0 4-1.79 4-4 0-1.66-1.34-3-3-3zm13.71-9.37l-1.34-1.34a.996.996 0 00-1.41 0L9 12.25 11.75 15l8.96-8.96a.996.996 0 000-1.41z"/>
      </svg>
    ),
  },
  {
    title: "Gaming",
    description: "Cozy games and rhythm games",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
        <path d="M21.58 16.09l-1.09-7.66A3.996 3.996 0 0016.53 5H7.47C5.48 5 3.79 6.46 3.51 8.43l-1.09 7.66C2.2 17.63 3.39 19 4.94 19c.68 0 1.32-.27 1.8-.75L9 16h6l2.25 2.25c.48.48 1.13.75 1.8.75 1.56 0 2.75-1.37 2.53-2.91zM11 11H9v2H8v-2H6v-1h2V8h1v2h2v1zm4 2c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2-3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
      </svg>
    ),
  },
  {
    title: "Music",
    description: "J-Pop and city pop vibes",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
        <path d="M12 3v9.28c-.47-.17-.97-.28-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z"/>
      </svg>
    ),
  },
]

export function HobbiesSection() {
  return (
    <section className="py-16 px-4 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl text-center text-foreground mb-12">
          Things I Love
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {hobbies.map((hobby, index) => (
            <Card 
              key={hobby.title}
              className="p-6 bg-card/80 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/50 transition-all hover:scale-110 hover:shadow-xl text-center group cursor-pointer"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="text-primary mb-4 flex justify-center group-hover:scale-125 transition-transform">
                {hobby.icon}
              </div>
              <h3 className="font-bold text-foreground mb-2">{hobby.title}</h3>
              <p className="text-sm text-muted-foreground">{hobby.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
