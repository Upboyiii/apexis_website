function EmvChip({ stroke }: { stroke: string }) {
  return (
    <div className="grid h-6 w-8 grid-cols-2 gap-0.5 rounded-[3px] bg-white/15 p-1">
      <span className="rounded-[1px] border" style={{ borderColor: stroke }} />
      <span className="rounded-[1px] border" style={{ borderColor: stroke }} />
      <span className="rounded-[1px] border" style={{ borderColor: stroke }} />
      <span className="rounded-[1px] border" style={{ borderColor: stroke }} />
    </div>
  )
}

function WirelessIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 40" className={className} aria-hidden="true">
      <path
        d="M 8,10 C 13,15 13,25 8,30 M 15,3 C 23,12 23,28 15,37 M 22,-4 C 33,8 33,32 22,44"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  )
}

function CardStack() {
  return (
    <div className="relative mx-auto h-[260px] w-full max-w-[440px]">
      <div className="absolute left-0 top-0 h-[164px] w-[260px] rounded-xl border border-border bg-gradient-to-br from-card to-secondary p-6 shadow-[0_12px_24px_rgba(0,0,0,0.45)]">
        <div className="flex items-start justify-between">
          <EmvChip stroke="oklch(0.65 0 0)" />
          <WirelessIcon className="h-8 w-6 text-muted-foreground" />
        </div>
        <div className="mt-4">
          <p className="font-medium tracking-[2px] text-muted-foreground">•••• •••• •••• 4921</p>
          <div className="mt-2 flex items-end justify-between">
            <p className="text-[10px] font-semibold tracking-wide text-muted-foreground">CORPORATE PURSUIT</p>
            <p className="text-[13px] font-bold tracking-wide text-foreground">SGD</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 right-0 h-[164px] w-[260px] rounded-xl bg-gradient-to-br from-primary to-accent p-6 shadow-[0_12px_24px_rgba(0,0,0,0.45)]">
        <div className="flex items-start justify-between">
          <EmvChip stroke="oklch(0.85 0.05 195)" />
          <WirelessIcon className="h-8 w-6 text-primary-foreground/60" />
        </div>
        <div className="mt-4">
          <p className="font-medium tracking-[2px] text-primary-foreground/80">•••• •••• •••• 8832</p>
          <div className="mt-2 flex items-end justify-between">
            <p className="text-[9px] font-bold tracking-wide text-primary-foreground/70">VIRTUAL INSTANT</p>
            <p className="text-[13px] font-bold tracking-wide text-primary-foreground">SGD</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ProductsPillarCards() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <CardStack />

      <div>
        <h3 className="text-xl font-bold text-foreground sm:text-[22px]">
          2. Secure Corporate Cards (Physical &amp; Virtual)
        </h3>
        <p className="mt-3 text-base font-semibold text-primary">The Right Form Factor for Every Spend.</p>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          Shift the financial burden away from your employees. Equip your workforce with corporate-owned cards tied
          directly to your centralized SGD repository, completely eliminating personal liability and compliance risks.
        </p>

        <ul className="mt-6 space-y-3">
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Instant Virtual Cards:</span> Deploy immediately for
              SaaS, ads, or specific vendors.
            </p>
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Premium Physical Cards:</span> For on-the-ground
              business travel and procurement.
            </p>
          </li>
        </ul>
      </div>
    </div>
  )
}
