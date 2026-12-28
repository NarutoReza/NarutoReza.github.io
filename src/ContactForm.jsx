import { useState } from 'react'
import { profile } from './content.js'

export default function ContactForm() {
  const [status, setStatus] = useState('idle')

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    data.set('_subject', `Portfolio message from ${data.get('name')}`)
    data.set('_template', 'table')

    setStatus('sending')
    try {
      const response = await fetch(profile.formEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: data })
      const result = await response.json()
      // The service can answer 200 and still refuse, so check its own success flag.
      if (!response.ok || String(result.success) !== 'true') throw new Error(result.message ?? response.status)
      form.reset()
      setStatus('sent')
    } catch (error) {
      console.error('Contact form:', error.message)
      setStatus('failed')
    }
  }

  const messages = {
    sending: 'Sending…',
    sent: 'Message sent. Thank you, I’ll reply by email.',
    failed: `That didn’t send. Your message is still here, or you can email ${profile.email}.`,
  }

  return (
    <form className="pane" onSubmit={submit} data-in>
      <h3 className="title">message</h3>
      <label htmlFor="name">Your name</label>
      <input id="name" name="name" autoComplete="name" required />
      <label htmlFor="email">Your email</label>
      <input id="email" name="email" type="email" autoComplete="email" required />
      <label htmlFor="message">Message</label>
      <textarea id="message" name="message" rows="5" required />
      <input name="_honey" type="text" tabIndex="-1" autoComplete="off" aria-hidden="true" hidden />
      <button className="button" disabled={status === 'sending'}>Send message</button>
      <p role="status" className={status === 'failed' ? 'bad' : 'good'}>{messages[status]}</p>
    </form>
  )
}
