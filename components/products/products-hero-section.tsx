import Link from "next/link"
import { Button } from "@/components/ui/button"

export function ProductsHeroSection() {
  return (
    <section className="relative border-b border-border">
      <div className="absolute top-1/4 left-1/4 h-80 w-80 rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-accent/10 blur-[100px]" />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-28 md:px-6 md:pb-24 md:pt-32">
        <span className="mb-4 block text-sm font-medium uppercase tracking-wider text-primary">Products</span>

        <h1 className="max-w-4xl text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[54px]">
          Empower Your Enterprise. Simplify Every Spend.
        </h1>

        <p className="mt-6 max-w-3xl text-lg font-semibold text-foreground/90 sm:text-xl">
          The Next-Generation Corporate Travel &amp; Spend Management Ecosystem by Apexis.
        </p>

        <p className="mt-6 max-w-3xl text-pretty text-base leading-relaxed text-muted-foreground">
          <span className="font-bold text-foreground">Absolute Control. Real-Time Clarity.</span> Issue secure,
          corporate-owned SGD cards—available instantly as virtual cards or issued as premium physical cards—and
          monitor every business expense through a centralized backend dashboard. Eliminate out-of-pocket friction and
          gain total custody over company cash flow.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 glow-cyan">
            <Link href="/#contact">Schedule an Executive Briefing</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-border bg-transparent hover:border-primary hover:bg-card hover:text-primary"
          >
            <Link href="#core-pillars">Discover the Platform</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
