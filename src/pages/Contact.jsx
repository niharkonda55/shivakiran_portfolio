import { useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import { Mail, MessageSquare, Users } from 'lucide-react'

const engagements = [
  {
    title: 'Consulting & Advisory',
    description: 'Strategic guidance on biotech translation, ethics, and ecosystem alignment.',
  },
  {
    title: 'Research Collaboration',
    description: 'Partnering on high-impact research with clear pathways to deployment.',
  },
  {
    title: 'Speaking & Mentorship',
    description: 'Keynotes, workshops, and mentorship focused on responsible innovation.',
  },
]

const Contact = () => {
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('submitting')
    setError('')
    setSuccessMessage('')

    const formData = new FormData(event.target)
    const payload = Object.fromEntries(formData.entries())

    try {
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(data.message || 'Unable to send message. Please try again.')
      }

      setStatus('success')
      setSuccessMessage(data.message || 'Message sent successfully.')
      event.target.reset()
    } catch (err) {
      setError(err.message || 'Something went wrong.')
      setStatus('error')
    }
  }

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.25em] text-ink/60">Work With Me</p>
        <h1 className="text-3xl font-heading text-ink">Let’s build purposeful biotech together</h1>
        <p className="text-ink/70 max-w-3xl">
          Collaborations that combine scientific rigor with ethical, systems-informed leadership.
          Choose the best way to work together and reach out using the form below.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          {engagements.map((item, idx) => (
            <Reveal
              key={item.title}
              delay={idx * 0.05}
              className="glass rounded-2xl p-5"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-teal/10 text-ink">
                  {idx === 0 && <MessageSquare size={18} />}
                  {idx === 1 && <Users size={18} />}
                  {idx === 2 && <Mail size={18} />}
                </div>
                <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
              </div>
              <p className="text-ink/70 leading-relaxed">{item.description}</p>
            </Reveal>
          ))}
        </div>

        <motion.div
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="lg:col-span-2 glass rounded-3xl p-6 md:p-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-teal/10 text-ink">
              <Mail size={20} />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-ink/60">Contact</p>
              <p className="text-xl font-semibold text-ink">Send a note</p>
            </div>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1 text-sm text-ink/80">
                Name
                <input
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-ink/10 bg-white focus:outline-none focus:ring-2 focus:ring-teal/60"
                  placeholder="Your full name"
                  disabled={status === 'submitting'}
                />
              </label>
              <label className="flex flex-col gap-1 text-sm text-ink/80">
                Email
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-ink/10 bg-white focus:outline-none focus:ring-2 focus:ring-teal/60"
                  placeholder="you@example.com"
                  disabled={status === 'submitting'}
                />
              </label>
            </div>
            <label className="flex flex-col gap-1 text-sm text-ink/80">
              Message
              <textarea
                name="message"
                required
                rows="5"
                className="w-full px-4 py-3 rounded-xl border border-ink/10 bg-white focus:outline-none focus:ring-2 focus:ring-teal/60"
                placeholder="How can we collaborate?"
                disabled={status === 'submitting'}
              />
            </label>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-ink text-white font-semibold shadow-md hover:-translate-y-0.5 transition-transform disabled:opacity-60"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
              {status === 'success' && (
                <p className="text-sm text-green-700">{successMessage}</p>
              )}
              {status === 'error' && <p className="text-sm text-red-700">{error}</p>}
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  )
}

export default Contact

