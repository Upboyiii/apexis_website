import { Plus } from "lucide-react"

function DashboardMockup() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card/80 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-sm">
      <div className="flex">
        <div className="hidden w-14 shrink-0 border-r border-border bg-secondary/50 sm:block" />

        <div className="flex-1 p-5">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-4 py-3">
              <p className="text-xs font-semibold text-emerald-400">SGD Balance Pool</p>
              <p className="mt-1 text-base font-bold text-emerald-300">S$ 245,500.00</p>
            </div>
            <div className="flex flex-1 items-center gap-3 rounded-md border border-border bg-secondary/60 px-4 py-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary">
                <Plus className="h-3.5 w-3.5 text-primary-foreground" />
              </span>
              <span className="text-[13px] font-semibold text-foreground">Issue New Card</span>
            </div>
          </div>

          <div className="mt-6 space-y-0">
            <div className="border-t border-border" />
            <div className="flex items-center gap-3 py-3">
              <span className="h-4 w-4 shrink-0 rounded-full bg-emerald-500" />
              <span className="h-3 w-20 rounded-sm bg-muted-foreground/30" />
              <span className="ml-2 hidden h-3 w-24 rounded-sm bg-muted-foreground/20 sm:block" />
              <span className="ml-auto text-xs font-bold text-foreground">S$ 24.50</span>
            </div>
            <div className="border-t border-border/60" />
            <div className="flex items-center gap-3 py-3">
              <span className="h-4 w-4 shrink-0 rounded-full bg-amber-500" />
              <span className="h-3 w-16 rounded-sm bg-muted-foreground/30" />
              <span className="ml-2 hidden h-3 w-28 rounded-sm bg-muted-foreground/20 sm:block" />
              <span className="ml-auto text-xs font-bold text-foreground">S$ 1,240.00</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ProductsPillarDashboard() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <h3 className="text-xl font-bold text-foreground sm:text-[22px]">
          1. The Centralized Backend Dashboard
        </h3>
        <p className="mt-3 text-base font-semibold text-primary">Your Financial Command Center.</p>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          Stop waiting for month-end statements to understand your cash flow. Our secure backend dashboard gives
          finance leaders real-time telemetry on every dollar moving through the organization.
        </p>

        <ul className="mt-6 space-y-3">
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Instant Monitoring:</span> Track spend the exact second
              a card is swiped.
            </p>
          </li>
          <li className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Centralized Control:</span> Spin up virtual cards or
              adjust limits instantly.
            </p>
          </li>
        </ul>
      </div>

      <DashboardMockup />
    </div>
  )
}
