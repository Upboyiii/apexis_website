import type { Metadata } from "next"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { ParticlesBackground } from "@/components/particles-background"
import { ProductsHeroSection } from "@/components/products/products-hero-section"
import { ProductsPillarCards } from "@/components/products/products-pillar-cards"
import { ProductsPillarDashboard } from "@/components/products/products-pillar-dashboard"
import { ProductsSovereigntySection } from "@/components/products/products-sovereignty-section"

export const metadata: Metadata = {
  title: "Products | APEXIS PTE. LTD",
  description:
    "Apexis corporate travel and spend management — centralized dashboards, virtual and physical corporate cards.",
}

export default function ProductsPage() {
  return (
    <main className="relative min-h-screen bg-background">
      <ParticlesBackground />
      <Header />
      <ProductsHeroSection />
      <ProductsSovereigntySection />

      <section id="core-pillars" className="relative border-t border-border py-16 md:py-24">
        <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[150px]" />

        <div className="container relative z-10 mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="text-center text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Core Pillars of the Apexis Spend Platform
          </h2>

          <div className="mt-14 space-y-20">
            <ProductsPillarDashboard />
            <ProductsPillarCards />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
