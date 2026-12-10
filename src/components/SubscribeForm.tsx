import { useId, useState, type FormEvent } from 'react'
import { EMAIL_PATTERN, subscribe } from '../lib/subscribe'
import { site } from '../config/site'

type State =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'invalid'; message: string }
  | { kind: 'error'; message: string }
  | { kind: 'success'; message: string }

export function SubscribeForm() {
  const inputId = useId()
  const messageId = useId()
  const [email, setEmail] = useState('')
  const [state, setState] = useState<State>({ kind: 'idle' })

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const value = email.trim()

    if (!value) return setState({ kind: 'invalid', message: 'Please enter your email address.' })
    if (!EMAIL_PATTERN.test(value))
      return setState({ kind: 'invalid', message: 'That doesn’t look like a valid email address.' })

    setState({ kind: 'submitting' })
    const result = await subscribe(value)

    if (result.status === 'subscribed') {
      setEmail('')
      setState({ kind: 'success', message: 'Thank you. We’ll be in touch when we launch.' })
    } else if (result.status === 'not-connected') {
      setState({
        kind: 'success',
        message: `Thanks for your interest! Our mailing list opens soon. Until then, say hello at ${site.email}.`,
      })
    } else {
      setState({ kind: 'error', message: result.message })
    }
  }

  const hasProblem = state.kind === 'invalid' || state.kind === 'error'
  const message = 'message' in state ? state.message : ''

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <label
        htmlFor={inputId}
        className="mb-4 block text-[0.7rem] font-medium tracking-[0.18em] text-muted uppercase"
      >
        Be the first to know
      </label>

      <div
        className={`flex items-center gap-3 border-b pb-2 transition-colors duration-300 focus-within:border-ink ${
          hasProblem ? 'border-accent' : 'border-line'
        }`}
      >
        <input
          id={inputId}
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (state.kind !== 'idle' && state.kind !== 'submitting') setState({ kind: 'idle' })
          }}
          aria-invalid={hasProblem || undefined}
          aria-describedby={message ? messageId : undefined}
          disabled={state.kind === 'submitting'}
          className="min-w-0 flex-1 bg-transparent py-2 font-sans text-base text-ink placeholder:text-muted/60 focus:outline-none sm:text-[1.05rem]"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          disabled={state.kind === 'submitting'}
          className="group grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-ink text-canvas transition-all duration-300 hover:scale-105 hover:bg-[#2b2925] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent disabled:cursor-wait disabled:opacity-60"
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      <p
        id={messageId}
        role={hasProblem ? 'alert' : 'status'}
        aria-live="polite"
        className={`mt-3 min-h-[1.5rem] text-sm leading-relaxed ${
          hasProblem ? 'text-[#c45a33]' : 'text-muted'
        }`}
      >
        {message}
      </p>
    </form>
  )
}
