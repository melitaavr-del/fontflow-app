export function Logo() {
  return (
    <a href="#top" className="flex items-center" aria-label="FontFlow home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/fontflow-logo.svg" alt="FontFlow" className="h-8 w-auto" height={32} />
    </a>
  )
}
