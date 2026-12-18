import { CheckCircle2 } from 'lucide-react'

export type Toast = { id: number; message: string }

export function Toaster({ toasts }: { toasts: Toast[] }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex flex-col items-center gap-2 px-4"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="toast-in flex items-center gap-2 rounded-full border border-sky-300/20 bg-popover px-4 py-2.5 text-sm font-medium text-foreground shadow-xl shadow-black/40"
        >
          <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
          {t.message}
        </div>
      ))}
    </div>
  )
}
