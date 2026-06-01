"use client"

import { Card } from "@/components/ui/card"

const skills = [
  { name: "Web Design", level: 90, color: "bg-primary" },
  { name: "Illustration", level: 85, color: "bg-secondary" },
  { name: "Photography", level: 75, color: "bg-accent" },
  { name: "Animation", level: 80, color: "bg-primary" },
]

export function SkillsSection() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl text-center text-foreground mb-12">
          My Skills
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <Card 
              key={skill.name}
              className="p-6 bg-card/80 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/50 transition-all hover:scale-105 hover:shadow-lg"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium text-foreground">{skill.name}</span>
                <span className="text-primary font-bold">{skill.level}%</span>
              </div>
              <div className="h-4 bg-muted rounded-full overflow-hidden">
                <div 
                  className={`h-full ${skill.color} rounded-full transition-all duration-1000`}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
