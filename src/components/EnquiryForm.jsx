import { useState } from 'react'
import { Button } from './Button.jsx'

export function EnquiryForm({ context }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState(
    context ? `Hi, I’d like to know more about ${context}.` : ''
  )

  function onSubmit(e) {
    e.preventDefault()
    const payload = { name, phone, message, context: context || null }
    console.log('Enquiry submitted', payload)
    setName('')
    setPhone('')
    setMessage(context ? `Hi, I’d like to know more about ${context}.` : '')
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="space-y-1">
          <div className="text-sm font-medium text-slate-800">Name</div>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Your name"
            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none transition focus:border-slate-300 focus:ring-2 focus:ring-slate-900/10"
          />
        </label>
        <label className="space-y-1">
          <div className="text-sm font-medium text-slate-800">Phone</div>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            inputMode="tel"
            placeholder="Your phone number"
            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none transition focus:border-slate-300 focus:ring-2 focus:ring-slate-900/10"
          />
        </label>
      </div>

      <label className="space-y-1 block">
        <div className="text-sm font-medium text-slate-800">Message</div>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={4}
          placeholder="Tell us what you need"
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-slate-300 focus:ring-2 focus:ring-slate-900/10"
        />
      </label>

      <Button type="submit" className="w-full sm:w-auto">
        Submit enquiry
      </Button>
    </form>
  )
}

