'use client'

import { useState } from 'react'
import { Check, Sparkles } from 'lucide-react'
import { ShimmerButton } from '@/components/shimmer-button'
import { CHECKOUT_URL } from '@/lib/checkout'
import { cn } from '@/lib/utils'

export type PlanId = 'starter' | 'pro' | 'studio'

type Plan = {
  id: PlanId
  name: string
  monthly: number
  yearly: number
  tagline: string
  features: string[]
  cta: string
  popular?: boolean
}

const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthly: 0,
    yearly: 0,
    tagline: 'For trying out FontFlow',
    features: ['3 style generations per day', 'Curated Google Font pairings', '1-click HEX color copy'],
    cta: 'Start Free',
  },
  {
    id: 'pro',
    name: 'Pro',
    monthly: 12,
    yearly: 8,
    tagline: 'For designers shipping brands',
    features: [
      'Unlimited AI style generations',
      'Export to CSS & Figma Tokens (JSON)',
      'Full editorial & display font library',
      'Saved brand history',
    ],
    cta: 'Upgrade to Pro',
    popular: true,
  },
  {
    id: 'studio',
    name: 'Studio',
    monthly: 29,
    yearly: 19,
    tagline: 'For teams and agencies',
    features: [
      'Everything in Pro',
      'Shared brand libraries for teams',
      'Priority AI image analysis',
      'Custom font uploads',
    ],
    cta: 'Get Studio',
  },
]

const outlineButton =
  'inline-flex h-11 w-full items-center justify-center rounded-xl border border-sky-300/25 bg-transparent text-sm font-semibold text-foreground transition-colors hover:border-primary/60 hover:bg-primary/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

type PricingProps = {
  onStartFree: () => void
}

export function Pricing({ onStartFree }: PricingProps) {
  const [yearly, setYearly] = useState(false)

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="mx-auto mt-28 w-full max-w-6xl scroll-mt-8 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="pricing-title"
          className="font-serif text-4xl leading-tight text-balance text-foreground sm:text-5xl"
        >
          Simple, transparent pricing
        </h2>
        <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          Start for free. Upgrade when you need unlimited visual systems and seamless Figma export.
        </p>
      </div>

      <div className="mt-8 flex items-center justify-center gap-3 text-sm">
        <span className={cn('font-medium transition-colors', !yearly ? 'text-foreground' : 'text-muted-foreground')}>
          Monthly
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={yearly}
          aria-label="Bill yearly"
          onClick={() => setYearly((v) => !v)}
          className="relative h-7 w-12 rounded-full border border-sky-300/25 bg-card backdrop-blur-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-checked:border-primary/60 aria-checked:bg-primary/20"
        >
          <span
            className={cn(
              'absolute left-0.5 top-0.5 size-5 rounded-full bg-primary shadow-[0_0_14px] shadow-primary/60 transition-transform duration-300',
              yearly && 'translate-x-5',
            )}
          />
        </button>
        <span className={cn('font-medium transition-colors', yearly ? 'text-foreground' : 'text-muted-foreground')}>
          Yearly{' '}
          <span className="ml-1 rounded-full bg-primary/15 px-2 py-0.5 text-xs font-semibold text-primary">
            Save 30%
          </span>
        </span>
      </div>

      <div className="mt-12 grid items-stretch gap-5 md:grid-cols-3">
        {PLANS.map((plan) => {
          const price = yearly ? plan.yearly : plan.monthly
          return (
            <article
              key={plan.id}
              className={cn(
                'lift relative flex flex-col rounded-3xl border bg-card p-7 backdrop-blur-xl',
                plan.popular
                  ? 'border-primary shadow-[0_0_60px_-12px] shadow-primary/45 md:-translate-y-3'
                  : 'border-sky-300/15',
              )}
            >
              {plan.popular && (
                <span className="absolute left-1/2 top-0 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  <Sparkles className="size-3" aria-hidden="true" />
                  Most Popular
                </span>
              )}

              <h3 className="font-serif text-2xl text-foreground">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>

              <p className="mt-6 flex items-baseline gap-1.5">
                <span key={`${plan.id}-${price}`} className="price-in font-serif text-5xl text-foreground tabular-nums">
                  ${price}
                </span>
                <span className="text-sm text-muted-foreground">
                  {plan.monthly === 0 ? '/ forever' : '/mo'}
                </span>
              </p>
              <p className="mt-1 h-4 text-xs text-muted-foreground">
                {plan.monthly === 0 ? 'Free, no card needed' : yearly ? 'Billed yearly' : 'Billed monthly'}
              </p>

              <ul className="mt-6 flex flex-1 flex-col gap-3 border-t border-sky-300/10 pt-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                {plan.popular ? (
                  <ShimmerButton
                    href={CHECKOUT_URL}
                    className="h-11 w-full"
                    wrapperClassName="flex w-full"
                    radius="xl"
                  >
                    {plan.cta}
                  </ShimmerButton>
                ) : plan.id === 'studio' ? (
                  <a
                    href={CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={outlineButton}
                  >
                    {plan.cta}
                  </a>
                ) : (
                  <button type="button" onClick={onStartFree} className={outlineButton}>
                    {plan.cta}
                  </button>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
