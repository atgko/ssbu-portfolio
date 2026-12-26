import { useState, type FormEvent } from 'react'

const FORM_URL = 'https://formspree.io/f/mwvywaag'

export type FormStatus = 'idle' | 'sending' | 'sent' | 'error'

/** Sends the short contact form. The hidden _gotcha field is only ever filled in by bots. */
export function useContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const fields = Object.fromEntries(new FormData(form))
    if (fields._gotcha) {
      setStatus('sent')
      return
    }
    setStatus('sending')
    try {
      const response = await fetch(FORM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(fields),
      })
      if (!response.ok) throw new Error(`Form service answered ${response.status}`)
      form.reset()
      setStatus('sent')
    } catch (error) {
      console.error('Contact form failed', error)
      setStatus('error')
    }
  }

  return { status, handleSubmit }
}
