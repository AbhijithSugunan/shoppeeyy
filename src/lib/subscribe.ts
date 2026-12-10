import { site } from '../config/site'

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export type SubscribeResult =
  | { status: 'subscribed' }
  | { status: 'not-connected' }
  | { status: 'error'; message: string }

/**
 * Sends the address to the configured email service.
 * When no service is configured, nothing is stored and the caller is told so,
 * so the UI never claims a sign-up that did not happen.
 * The request body works with Formspree and most simple JSON endpoints.
 */
export async function subscribe(email: string): Promise<SubscribeResult> {
  if (!site.subscribeEndpoint) return { status: 'not-connected' }

  try {
    const res = await fetch(site.subscribeEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email, source: 'coming-soon' }),
    })
    if (!res.ok) throw new Error(`Request failed (${res.status})`)
    return { status: 'subscribed' }
  } catch {
    return { status: 'error', message: 'Something went wrong. Please try again in a moment.' }
  }
}
