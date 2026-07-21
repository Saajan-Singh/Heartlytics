import { AuthPanel } from "@/components/auth-panel"
import { BrandLogo } from "@/components/brand-logo"
import { DashboardPreview } from "@/components/dashboard-preview"

export default function Page() {
  return (
    <main className="min-h-screen bg-background p-4 sm:p-6">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-[1500px] lg:grid-cols-[minmax(0,0.9fr)_minmax(560px,1.1fr)] lg:gap-6">
        <section className="flex min-h-[calc(100vh-2rem)] flex-col px-1 sm:px-6 lg:min-h-0 lg:px-10" aria-label="Account access">
          <header className="flex h-20 items-center text-lg">
            <BrandLogo />
          </header>
          <div className="flex flex-1 items-center justify-center py-8 lg:py-12">
            <AuthPanel />
          </div>
          <footer className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 py-6 text-xs text-muted-foreground">
            <span>© 2026 Heartlytics</span>
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Support</a>
          </footer>
        </section>
        <DashboardPreview />
      </div>
    </main>
  )
}
