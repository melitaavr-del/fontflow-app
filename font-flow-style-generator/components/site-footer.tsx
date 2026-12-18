'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Logo } from '@/components/logo'
import { copyText } from '@/lib/export'

const EMAIL = 'melitaavr@gmail.com'
const TELEGRAM_URL = 'https://t.me/demir_made'

const PRODUCT_LINKS = [
  { label: 'Generator', href: '#top' },
  { label: 'Font Library', href: '#results-title' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Figma Plugin', href: '#', soon: true },
]

const RESOURCE_LINKS = [
  { label: 'Style Guide', href: '#' },
  { label: 'Changelog', href: '#' },
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
]

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'size-[18px]',
  'aria-hidden': true,
}

const SOCIALS = [
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: 'Telegram',
    href: TELEGRAM_URL,
    icon: (
      <svg {...iconProps}>
        <path d="M21.5 4.5 2.8 11.7c-.8.3-.8 1.4 0 1.7l4.6 1.5 1.8 5.5c.2.7 1.1.9 1.6.4l2.6-2.5 4.6 3.4c.6.4 1.4.1 1.6-.6l3.3-15.1c.2-.9-.7-1.6-1.4-1.1Z" />
        <path d="m9.4 14.9 8.4-7.4" />
      </svg>
    ),
  },
  {
    label: 'X (Twitter)',
    href: '#',
    icon: (
      <svg {...iconProps}>
        <path d="M4 4l16 16M20 4 4 20" />
      </svg>
    ),
  },
]

const linkClass =
  'text-sm text-muted-foreground transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none'

function LinkColumn({ title, links }: { title: string; links: { label: string; href: string; soon?: boolean }[] }) {
  return (
    <nav aria-label={title}>
      <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground">{title}</h3>
      <ul className="mt-4 flex flex-col gap-3">
        {links.map((l) => (
          <li key={l.label} className="flex items-center gap-2">
            <a href={l.href} className={linkClass}>
              {l.label}
            </a>
            {l.soon && (
              <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-semibold text-primary">
                Soon
              </span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function SiteFooter({ onCopied }: { onCopied: (message: string) => void }) {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    const ok = await copyText(EMAIL)
    if (!ok) {
      onCopied('Copy failed — select and copy manually')
      return
    }
    setCopied(true)
    onCopied('Email copied to clipboard')
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <footer className="border-t border-sky-300/15 bg-[#040D26]/80 backdrop-blur-xl">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-8">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-pretty text-muted-foreground">
            AI-powered visual identity &amp; typography pairing for modern designers
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground/80">
            &copy; 2026 FontFlow. Crafted by Demir Kurt Studio.
          </p>
        </div>

        <LinkColumn title="Product" links={PRODUCT_LINKS} />
        <LinkColumn title="Resources" links={RESOURCE_LINKS} />

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground">Contact</h3>
          <div className="mt-4 flex items-center gap-2">
            <a href={`mailto:${EMAIL}`} className={`${linkClass} break-all`}>
              {EMAIL}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              className="lift flex size-8 shrink-0 items-center justify-center rounded-lg border border-sky-300/15 bg-card text-muted-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
            >
              {copied ? <Check className="size-4 text-primary" /> : <Copy className="size-4" />}
            </button>
          </div>
          <ul className="mt-5 flex items-center gap-3">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="lift flex size-10 items-center justify-center rounded-xl border border-sky-300/15 bg-card text-muted-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
