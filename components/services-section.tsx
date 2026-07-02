"use client"

import { Cloud, Shield, Code2, Smartphone, Database, Cpu } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useEffect, useRef, useState } from "react"

const services = [
  {
    icon: Cloud,
    title: "Cloud Computing",
    description:
      "Flexible, scalable cloud infrastructure solutions including cloud migration, hybrid cloud architecture design, and cloud-native application development.",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description:
      "Comprehensive security protection including security assessments, penetration testing, security operations, and incident response services.",
  },
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Custom software development services from requirements analysis to deployment and maintenance, providing complete software lifecycle management.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "iOS and Android native apps and cross-platform development, creating seamless mobile user experiences.",
  },
  {
    icon: Database,
    title: "Data Analytics",
    description:
      "Big data processing and analytics, business intelligence solutions, helping enterprises gain insights from their data.",
  },
  {
    icon: Cpu,
    title: "AI Solutions",
    description:
      "Artificial intelligence and machine learning application development, automated process optimization to boost business efficiency.",
  },
]

export function ServicesSection() {
  const [visibleCards, setVisibleCards] = useState<boolean[]>(Array(services.length).fill(false))
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers = cardsRef.current.map((card, index) => {
      if (!card) return null
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisibleCards((prev) => {
                const newState = [...prev]
                newState[index] = true
                return newState
              })
            }, index * 100)
          }
        },
        { threshold: 0.2 },
      )
      observer.observe(card)
      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [])

  return (
    <section id="services" className="py-24 md:py-32 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] animate-glow-pulse" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">Our Services</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Comprehensive IT Solutions
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We provide end-to-end IT services from infrastructure to application layer, meeting all your digital
            transformation needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              ref={(el) => {
                cardsRef.current[index] = el
              }}
              className={`transition-all duration-700 ${
                visibleCards[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <Card className="bg-card/50 border-border hover:border-primary/50 transition-all duration-500 group backdrop-blur-sm gradient-border h-full hover:scale-[1.02] hover:shadow-[0_0_30px_oklch(0.75_0.18_195_/_0.2)]">
                <CardContent className="p-6 md:p-8">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <service.icon className="w-6 h-6 text-primary transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
