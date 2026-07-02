"use client"

import { CheckCircle2 } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const features = [
  "Experienced Technical Team",
  "24/7 Technical Support",
  "Customized Solutions",
  "Agile Development Process",
  "Rigorous Quality Control",
  "Continuous Innovation",
]

const codeLines = [
  {
    indent: 0,
    content: [
      { text: "const ", color: "text-purple-400" },
      { text: "apexis ", color: "text-foreground" },
      { text: "= ", color: "text-muted-foreground" },
      { text: "{", color: "text-cyan-400" },
    ],
  },
  {
    indent: 1,
    content: [
      { text: "name: ", color: "text-muted-foreground" },
      { text: '"APEXIS PTE. LTD."', color: "text-green-400" },
      { text: ",", color: "text-muted-foreground" },
    ],
  },
  {
    indent: 1,
    content: [
      { text: "location: ", color: "text-muted-foreground" },
      { text: '"Singapore"', color: "text-green-400" },
      { text: ",", color: "text-muted-foreground" },
    ],
  },
  {
    indent: 1,
    content: [
      { text: "services: ", color: "text-muted-foreground" },
      { text: "[", color: "text-cyan-400" },
    ],
  },
  {
    indent: 2,
    content: [
      { text: '"Cloud Solutions"', color: "text-green-400" },
      { text: ",", color: "text-muted-foreground" },
    ],
  },
  {
    indent: 2,
    content: [
      { text: '"Software Development"', color: "text-green-400" },
      { text: ",", color: "text-muted-foreground" },
    ],
  },
  {
    indent: 2,
    content: [
      { text: '"IT Consulting"', color: "text-green-400" },
      { text: ",", color: "text-muted-foreground" },
    ],
  },
  { indent: 2, content: [{ text: '"AI Solutions"', color: "text-green-400" }] },
  {
    indent: 1,
    content: [
      { text: "]", color: "text-cyan-400" },
      { text: ",", color: "text-muted-foreground" },
    ],
  },
  {
    indent: 1,
    content: [
      { text: "mission: ", color: "text-muted-foreground" },
      { text: '"Innovation Drives Future"', color: "text-green-400" },
      { text: ",", color: "text-muted-foreground" },
    ],
  },
  {
    indent: 1,
    content: [
      { text: "support: ", color: "text-muted-foreground" },
      { text: '"24/7"', color: "text-green-400" },
    ],
  },
  { indent: 0, content: [{ text: "};", color: "text-cyan-400" }] },
]

function CodeTypingEffect({ isVisible }: { isVisible: boolean }) {
  const [displayedLines, setDisplayedLines] = useState<number>(0)
  const [currentLineChars, setCurrentLineChars] = useState<number>(0)
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    if (!isVisible) return

    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 530)

    return () => clearInterval(cursorInterval)
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    const getLineLength = (lineIndex: number) => {
      return codeLines[lineIndex].content.reduce((acc, part) => acc + part.text.length, 0)
    }

    const typeInterval = setInterval(() => {
      setCurrentLineChars((prev) => {
        if (displayedLines >= codeLines.length) {
          clearInterval(typeInterval)
          return prev
        }

        const currentLineLength = getLineLength(displayedLines)

        if (prev >= currentLineLength) {
          setDisplayedLines((d) => d + 1)
          return 0
        }

        return prev + 1
      })
    }, 50)

    return () => clearInterval(typeInterval)
  }, [isVisible, displayedLines])

  const renderLine = (lineIndex: number, charLimit?: number) => {
    const line = codeLines[lineIndex]
    let charsRemaining = charLimit ?? Number.POSITIVE_INFINITY

    return (
      <div key={lineIndex} className="flex">
        <span className="text-muted-foreground/50 w-6 text-right mr-4 select-none">{lineIndex + 1}</span>
        <span style={{ marginLeft: `${line.indent * 1.5}rem` }}>
          {line.content.map((part, partIndex) => {
            if (charsRemaining <= 0) return null
            const displayText = part.text.slice(0, charsRemaining)
            charsRemaining -= part.text.length
            return (
              <span key={partIndex} className={part.color}>
                {displayText}
              </span>
            )
          })}
          {lineIndex === displayedLines && showCursor && (
            <span className="inline-block w-2 h-4 bg-primary ml-0.5 animate-pulse" />
          )}
        </span>
      </div>
    )
  }

  return (
    <div className="font-mono text-sm leading-6 space-y-1">
      {codeLines.map((_, index) => {
        if (index < displayedLines) {
          return renderLine(index)
        } else if (index === displayedLines) {
          return renderLine(index, currentLineChars)
        }
        return null
      })}
    </div>
  )
}

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [visibleFeatures, setVisibleFeatures] = useState<boolean[]>(Array(features.length).fill(false))
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          features.forEach((_, index) => {
            setTimeout(() => {
              setVisibleFeatures((prev) => {
                const newState = [...prev]
                newState[index] = true
                return newState
              })
            }, index * 150)
          })
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="py-24 md:py-32 relative" ref={sectionRef}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left content with fade-in animation */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">About Us</span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Your Trusted
              <span className="text-primary"> IT Partner</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              APEXIS PTE. LTD. is a Singapore-based IT services company dedicated to providing innovative and reliable
              technology solutions for enterprises. Our team of experienced technology experts is committed to helping
              clients achieve digital transformation and enhance business competitiveness.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 transition-all duration-500 ${
                    visibleFeatures[index] ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                  }`}
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`relative transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
          >
            <div className="aspect-square rounded-2xl bg-card border border-border overflow-hidden gradient-border hover:shadow-[0_0_40px_oklch(0.75_0.18_195_/_0.2)] transition-all duration-500">
              {/* Grid background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.25_0.02_250)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.25_0.02_250)_1px,transparent_1px)] bg-[size:40px_40px]" />

              {/* Floating glow orbs */}
              <div className="absolute top-1/4 left-1/4 w-20 h-20 bg-primary/20 rounded-xl blur-xl animate-float" />
              <div className="absolute bottom-1/3 right-1/4 w-16 h-16 bg-accent/20 rounded-xl blur-xl animate-float-reverse" />
              <div className="absolute top-1/2 right-1/3 w-12 h-12 bg-primary/15 rounded-full blur-lg animate-glow-pulse" />

              {/* Code editor header */}
              <div className="absolute top-0 left-0 right-0 h-8 bg-background/80 border-b border-border flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-4 text-xs text-muted-foreground font-mono">apexis.config.ts</span>
              </div>

              {/* Code typing animation */}
              <div className="absolute inset-0 pt-12 px-4 overflow-hidden">
                <CodeTypingEffect isVisible={isVisible} />
              </div>
            </div>

            {/* Glow effect */}
            <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-3xl -z-10 animate-glow-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}
