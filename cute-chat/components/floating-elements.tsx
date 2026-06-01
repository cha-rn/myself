"use client"

import { useEffect, useState } from "react"

interface FloatingElement {
  id: number
  x: number
  y: number
  type: string
  delay: number
  duration: number
  size: number
  rotation: number
  color: string
}

export function FloatingElements() {
  const [elements, setElements] = useState<FloatingElement[]>([])

  useEffect(() => {
    const types = ["bow", "star", "sparkle"]
    const colors = ["#e8b4b8", "#d4a5a5", "#c9b1d4", "#f5e6e8", "#dcc4c4"]
    
    const newElements: FloatingElement[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      type: types[Math.floor(Math.random() * types.length)],
      delay: Math.random() * 8,
      duration: Math.random() * 6 + 12,
      size: Math.random() * 8 + 12,
      rotation: Math.random() * 20 - 10,
      color: colors[Math.floor(Math.random() * colors.length)],
    }))

    setElements(newElements)
  }, [])

  const renderIcon = (type: string, size: number, color: string) => {
    switch (type) {
      case "bow":
        return (
          <svg width={size * 1.5} height={size} viewBox="0 0 30 20" fill={color}>
            <ellipse cx="8" cy="10" rx="7" ry="6" />
            <ellipse cx="22" cy="10" rx="7" ry="6" />
            <circle cx="15" cy="10" r="3" />
            <path d="M12 16 L15 24 L15 24 L18 16" fill={color} />
          </svg>
        )
      case "star":
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
            <path d="M12 2L14.09 8.26L21 9.27L16 14.14L17.18 21.02L12 17.77L6.82 21.02L8 14.14L3 9.27L9.91 8.26L12 2Z" />
          </svg>
        )
      case "sparkle":
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
            <path d="M12 0L13.5 8.5L22 10L13.5 11.5L12 20L10.5 11.5L2 10L10.5 8.5L12 0Z" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((el) => (
        <div
          key={el.id}
          className="absolute opacity-30"
          style={{
            left: `${el.x}%`,
            top: `${el.y}%`,
            transform: `rotate(${el.rotation}deg)`,
            animation: `floatGentle ${el.duration}s ease-in-out infinite`,
            animationDelay: `${el.delay}s`,
          }}
        >
          {renderIcon(el.type, el.size, el.color)}
        </div>
      ))}
      <style jsx>{`
        @keyframes floatGentle {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-10px) rotate(3deg);
            opacity: 0.4;
          }
        }
      `}</style>
    </div>
  )
}
