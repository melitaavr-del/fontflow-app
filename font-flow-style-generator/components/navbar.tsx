import { Sparkles } from 'lucide-react'
import { Logo } from '@/components/logo'
import { ShimmerButton } from '@/components/shimmer-button'
import { CHECKOUT_URL } from '@/lib/checkout'

type NavbarProps = {
  remaining: number
}

export function Navbar({ remaining }: NavbarProps) {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-5 sm:px-6">
      <Logo />
      <div className="flex items-center gap-3">
        <span className="hidden items-center gap-1.5 rounded-full border border-sky-300/15 bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-xl sm:inline-flex">
          <span
            className={`size-1.5 rounded-full ${remaining > 0 ? 'bg-primary' : 'bg-destructive'}`}
            aria-hidden="true"
          />
          {remaining} free generation{remaining === 1 ? '' : 's'} left
        </span>
        <ShimmerButton href={CHECKOUT_URL} className="h-9 px-4">
          <Sparkles className="size-4" aria-hidden="true" />
          Upgrade to Pro
        </ShimmerButton>
      </div>
    </header>
  )
}
