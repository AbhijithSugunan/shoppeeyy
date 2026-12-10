import { BloomMark } from './BloomMark'

/** Shoppeeyy logo: Bloom mark + Signature wordmark ("Shopp" roman, "eeyy" italic glow). */
export function Logo() {
  return (
    <a
      href="./"
      className="group inline-flex items-center gap-2 text-ink no-underline"
      aria-label="Shoppeeyy home"
    >
      <BloomMark
        size={28}
        className="shrink-0 transition-transform duration-700 ease-out group-hover:rotate-[72deg]"
      />
      <span className="font-serif text-[1.7rem] leading-none font-medium tracking-[-0.02em]">
        Shopp<em className="text-gradient">eeyy</em>
      </span>
    </a>
  )
}
