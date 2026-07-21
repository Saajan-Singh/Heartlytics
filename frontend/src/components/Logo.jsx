/**
 * Logo Component — Heartlytics
 *
 * Usage:
 *   <Logo />                   — default (md) size with text
 *   <Logo size="sm" />         — small (sidebar / mobile)
 *   <Logo size="lg" />         — large (landing hero)
 *   <Logo iconOnly />          — icon circle only, no text
 *   <Logo textOnly />          — wordmark only, no icon
 */

const sizes = {
  sm: { circle: 'w-8 h-8',  icon: 'text-lg',   text: 'text-lg'  },
  md: { circle: 'w-10 h-10', icon: 'text-2xl',  text: 'text-2xl' },
  lg: { circle: 'w-14 h-14', icon: 'text-3xl',  text: 'text-3xl' },
}

export default function Logo({ size = 'md', iconOnly = false, textOnly = false, className = '' }) {
  const s = sizes[size] ?? sizes.md

  return (
    <span className={`flex items-center gap-3 select-none ${className}`}>
      {/* Icon Circle */}
      {!textOnly && (
        <span
          className={`${s.circle} bg-[#B7102A] rounded-full flex items-center justify-center flex-shrink-0 pulse-glow`}
          aria-hidden="true"
        >
          <iconify-icon
            icon="lucide:heart-pulse"
            class={`text-white ${s.icon}`}
          />
        </span>
      )}

      {/* Wordmark */}
      {!iconOnly && (
        <span className={`${s.text} font-bold tracking-tight leading-none`}>
          <span className="text-[#B7102A]">Heart</span>
          <span className="text-[#0B1F44]">lytics</span>
        </span>
      )}
    </span>
  )
}
