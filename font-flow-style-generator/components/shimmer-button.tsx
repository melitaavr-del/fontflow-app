import { cn } from '@/lib/utils'

type ShimmerButtonProps = Omit<React.ComponentProps<'button'>, 'href'> & {
  radius?: 'full' | 'xl'
  wrapperClassName?: string
  href?: string
}

export function ShimmerButton({
  radius = 'full',
  wrapperClassName,
  className,
  children,
  disabled,
  href,
  ...props
}: ShimmerButtonProps) {
  const rounded = radius === 'full' ? 'rounded-full' : 'rounded-xl'
  const innerClassName = cn(
    'shimmer-inner inline-flex items-center justify-center gap-2 bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed',
    rounded,
    className,
  )

  return (
    <span
      className={cn(
        'shimmer-wrap shadow-[0_0_32px_-6px] shadow-primary/50 transition-[transform,box-shadow] duration-300 hover:scale-[1.04] hover:shadow-primary/70 active:scale-[0.98]',
        rounded,
        disabled && 'opacity-60',
        wrapperClassName,
      )}
    >
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={innerClassName}>
          {children}
        </a>
      ) : (
        <button disabled={disabled} className={innerClassName} {...props}>
          {children}
        </button>
      )}
    </span>
  )
}
