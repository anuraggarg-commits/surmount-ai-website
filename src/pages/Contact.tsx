import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { PageTransition } from '../components/ui/PageTransition'
import { PageHero } from '../components/ui/PageHero'
import { FadeUp } from '../components/ui/FadeUp'
import { Button } from '../components/ui/Button'
import { CONTACT, WEB3FORMS_ACCESS_KEY } from '../data/site'
import './contact.css'

type FormState = {
  name: string
  email: string
  message: string
}

const EMPTY_FORM: FormState = { name: '', email: '', message: '' }
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

export function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (field: keyof FormState) => (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()
    if (!name || !email || !message) {
      setError('Please fill in your name, email, and message.')
      return
    }

    setError(null)
    setIsSubmitting(true)

    // Static SPA — Web3Forms delivers the message straight to CONTACT.email
    // in the background. The access key is registered to that inbox.
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Surmount AI enquiry — ${name}`,
          from_name: 'Surmount AI website',
          name,
          email,
          message,
        }),
      })

      const result: { success?: boolean; message?: string } = await response.json()
      if (!response.ok || !result.success) {
        throw new Error(result.message ?? 'Submission failed')
      }

      setIsSubmitted(true)
      setForm(EMPTY_FORM)
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'Unknown error'
      setError(
        `Sorry — your message couldn't be sent (${reason}). Please email us directly instead.`,
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <PageTransition>
      <PageHero
        eyebrow="// get in touch"
        title="Contact Us"
        sub="Advisory engagement, a question about our open-source tools, or just want to compare notes — drop us a line."
      />

      <section className="section">
        <div className="container contact">
          <FadeUp className="contact__form-wrap">
            {isSubmitted ? (
              <div className="contact__success" role="status">
                <span className="eyebrow">// message sent</span>
                <h2 className="contact__success-title">Thanks — your message is on its way.</h2>
                <p>
                  It&apos;s been delivered to{' '}
                  <a href={`mailto:${CONTACT.email}`} className="contact__list-link">
                    {CONTACT.email}
                  </a>
                  . We read every message and typically reply within a couple of
                  business days.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setIsSubmitted(false)}
                >
                  Send another
                </Button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Ada Lovelace"
                  />
                </div>

                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@company.com"
                  />
                </div>

                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="Tell us what you're working on…"
                  />
                </div>

                {error && (
                  <p className="contact__error" role="alert">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending…' : 'Send message'}
                </Button>
              </form>
            )}
          </FadeUp>

          <FadeUp className="contact__aside" delay={0.1}>
            <div className="contact__panel">
              <span className="eyebrow eyebrow--on-ink">// direct</span>
              <h2 className="contact__panel-title">Reach us directly</h2>
              <ul className="contact__list">
                <li>
                  <span className="contact__list-label">Email</span>
                  <a href={`mailto:${CONTACT.email}`} className="contact__list-link">
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <span className="contact__list-label">LinkedIn</span>
                  <a
                    href={CONTACT.linkedin}
                    className="contact__list-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    /company/surmount-ai
                  </a>
                </li>
                {/* <li>
                  <span className="contact__list-label">GitHub</span>
                  <a
                    href={CONTACT.github}
                    className="contact__list-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @surmount-ai
                  </a>
                </li> */}
              </ul>
            </div>
          </FadeUp>
        </div>
      </section>
    </PageTransition>
  )
}
