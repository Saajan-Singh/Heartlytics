import Link from "next/link"
import { HeartPulse } from "lucide-react"

export function BrandLogo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-1 rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 text-lg"
      aria-label="Heartlytics home"
    >
      <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
        <HeartPulse className="size-5" aria-hidden="true" />
      </span>
      <span className="font-bold tracking-tight text-foreground">
        Heart<span className="text-primary">lytics</span>
      </span>
    </Link>
  )
}
