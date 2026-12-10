import { Logo } from '../../components/Logo'
import { ThemeToggle } from '../../components/ThemeToggle'
import { SubscribeForm } from '../../components/SubscribeForm'
import { site } from '../../config/site'

const linkClass =
  'relative text-ink/80 transition-colors duration-300 hover:text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100'

export function ComingSoon() {
  return (
    <div className="mx-auto flex min-h-svh max-w-[1360px] flex-col px-6 sm:px-10 lg:px-16">
      {/* Header */}
      <header className="animate-rise flex items-center justify-between py-7 sm:py-9">
        <Logo />
        <div className="flex items-center gap-4 sm:gap-6">
          <a
            href={`mailto:${site.email}`}
            aria-label={`Email ${site.email}`}
            className={`${linkClass} -m-2.5 p-2.5 text-sm min-[440px]:m-0 min-[440px]:p-0`}
          >
            <span className="hidden min-[440px]:inline">{site.email}</span>
            <svg
              className="min-[440px]:hidden"
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m4 7 8 6 8-6" />
            </svg>
          </a>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex flex-1 flex-col justify-center pt-10 pb-14 sm:pt-14 lg:pt-4 lg:pb-12">
        {/* Hero */}
        <section aria-labelledby="headline">
          <p
            className="animate-rise mb-6 text-[0.95rem] text-muted sm:mb-8 sm:text-base"
            style={{ animationDelay: '120ms' }}
          >
            A little something beautiful is coming.
          </p>
          <h1
            id="headline"
            className="animate-rise font-serif text-[clamp(2.75rem,13vw,10.5rem)] leading-[1.04] font-normal tracking-[-0.035em] text-balance"
            style={{ animationDelay: '220ms' }}
          >
            Shopping, made <em className="text-gradient font-medium">beautiful.</em>
          </h1>
        </section>

        {/* Announcement */}
        <section
          aria-label="Announcement"
          className="animate-rise mt-12 border-t border-line pt-9 sm:mt-16 sm:pt-12 lg:mt-12"
          style={{ animationDelay: '380ms' }}
        >
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            <p className="min-w-0 max-w-[34rem] text-[1.05rem] leading-[1.7] text-ink/85 md:col-span-6 lg:col-span-5">
              Shoppeey is bringing together beautiful dresses, delicate jewellery and thoughtfully curated home decor.
              Discover a more delightful way to shop. Something special is on its way.
            </p>
            <div className="min-w-0 md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9">
              <SubscribeForm />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="animate-rise flex flex-col gap-5 border-t border-line py-7 text-sm sm:flex-row sm:items-end sm:justify-between"
        style={{ animationDelay: '520ms' }}
      >
        <div className="space-y-1 text-muted">
          <p className="text-ink/80">A new way to shop is coming.</p>
          <p className="flex items-center gap-2">
            Made with love.
            <span className="inline-flex gap-1" aria-hidden="true">
              {['text-accent', 'text-peach', 'text-blush'].map((c) => (
                <svg key={c} viewBox="0 0 24 24" width="12" height="12" className={c} fill="currentColor">
                  <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2.1 0 3.6 1.2 5.4 3.3 1.8-2.1 3.3-3.3 5.4-3.3 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21Z" />
                </svg>
              ))}
            </span>
          </p>
        </div>
        <nav aria-label="Social and contact">
          <ul className="flex gap-7">
            <li>
              {site.instagramUrl ? (
                <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Instagram
                </a>
              ) : (
                <span className="cursor-default text-muted" title="Coming soon">
                  Instagram <span className="text-muted/70">— soon</span>
                </span>
              )}
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={linkClass}>
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </footer>
    </div>
  )
}
