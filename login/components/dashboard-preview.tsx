import { Activity, Heart, ShieldCheck, Sparkles } from "lucide-react"

export function DashboardPreview() {
  return (
    <section className="relative hidden min-h-[calc(100vh-3rem)] overflow-hidden rounded-4xl bg-secondary p-10 lg:flex lg:items-center lg:justify-center" aria-label="Heartlytics health analysis preview">
      <div className="absolute left-10 top-10 max-w-sm">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-primary shadow-sm">
          <Sparkles className="size-4" aria-hidden="true" />
          AI-powered prediction
        </div>
        <h2 className="text-balance text-4xl font-bold tracking-tight text-foreground">Understand your heart. Protect your future.</h2>
        <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">Clinical-grade insights from advanced cardiovascular analysis, delivered in seconds.</p>
      </div>

      <div className="relative mt-36 w-full max-w-xl rounded-3xl bg-card p-6 shadow-2xl ring-1 ring-border/70">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex gap-2" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-primary" />
            <span className="size-2.5 rounded-full bg-accent" />
            <span className="size-2.5 rounded-full bg-success" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Health overview</span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <article className="rounded-2xl bg-muted p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Heart rate</p>
                <p className="mt-2 text-4xl font-bold text-foreground">72 <span className="text-sm font-medium text-muted-foreground">BPM</span></p>
              </div>
              <span className="rounded-xl bg-secondary p-2 text-primary"><Activity className="size-5" aria-hidden="true" /></span>
            </div>
            <svg className="mt-5 h-10 w-full text-primary" viewBox="0 0 240 40" fill="none" aria-hidden="true">
              <path d="M2 23h35l10-17 18 32 16-25 15 10h35l9-17 18 32 16-25 15 10h49" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </article>

          <article className="row-span-2 flex flex-col items-center justify-center rounded-2xl bg-primary p-5 text-primary-foreground">
            <div className="flex size-24 items-center justify-center rounded-full bg-card text-primary shadow-lg">
              <Heart className="size-12 fill-current" aria-hidden="true" />
            </div>
            <p className="mt-6 text-xs font-bold uppercase tracking-widest text-primary-foreground/70">Overall status</p>
            <p className="mt-1 text-2xl font-bold">Healthy</p>
            <p className="mt-2 text-center text-sm text-primary-foreground/75">Your indicators are within the optimal range.</p>
          </article>

          <article className="rounded-2xl bg-muted p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Risk profile</p>
            <div className="mt-4 flex items-center gap-4">
              <div className="flex size-16 items-center justify-center rounded-full border-[7px] border-border border-t-primary text-sm font-bold text-foreground">12%</div>
              <div>
                <p className="font-bold text-foreground">Low Risk</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Predicted for next 5 years</p>
              </div>
            </div>
          </article>
        </div>

        <div className="absolute -right-6 -top-10 rounded-2xl bg-card p-5 shadow-xl ring-1 ring-border/70">
          <div className="flex items-center gap-2 text-success">
            <ShieldCheck className="size-5" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-widest">Confidence</span>
          </div>
          <p className="mt-2 text-3xl font-bold text-foreground">98.4%</p>
        </div>
      </div>
    </section>
  )
}
