export function Logo() {
  return (
    <a
      href="./"
      className="group inline-flex items-center gap-2.5 text-ink no-underline"
      aria-label="Shoppeey home"
    >
      <span
        aria-hidden="true"
        className="bg-brand-gradient size-[18px] rounded-full transition-transform duration-500 group-hover:rotate-90 group-hover:scale-110"
      />
      <span className="font-serif text-[1.6rem] leading-none font-medium tracking-[-0.01em]">
        Shoppeey
      </span>
    </a>
  )
}
