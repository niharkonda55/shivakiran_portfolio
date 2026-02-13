import { useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import { Mail, MessageSquare, Users, Send } from 'lucide-react'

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
    <div className="space-y-12">
      <Reveal className="space-y-4">
        <p className="text-sm uppercase tracking-[0.25em] text-navy/60 font-medium">Work With Me</p>
        <h1 className="text-3xl font-heading text-navy leading-tight">Let’s build a purposeful future</h1>
        <p className="text-charcoal/80 max-w-3xl text-lg leading-relaxed">
          Collaborations that combine scientific rigor with ethical, systems-informed leadership.
          Choose the best way to work together and reach out using the form below.
        </p>
      </Reveal>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-5">
          {engagements.map((item, idx) => (
            <Reveal
              key={item.title}
              delay={idx * 0.05}
              className="glass rounded-xl p-6 border-l-4 border-gold bg-ivory/50"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-lg bg-gold/10 text-navy">
                  {idx === 0 && <MessageSquare size={18} />}
                  {idx === 1 && <Users size={18} />}
                  {idx === 2 && <Mail size={18} />}
                </div>
                <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
              </div>
              <p className="text-charcoal/70 leading-relaxed text-sm">{item.description}</p>
            </Reveal>
          ))}
        </div>

        <motion.div
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="lg:col-span-2 glass rounded-2xl p-6 md:p-10 border-t border-white/60 shadow-lg"
        >
          <div className="flex items-center gap-4 mb-8 border-b border-navy/5 pb-4">
            <div className="p-3 rounded-full bg-gold/10 text-navy">
              <Mail size={24} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gold font-bold">Contact</p>
              <p className="text-2xl font-heading text-navy">Send a note</p>
            </div>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6">
              <label className="flex flex-col gap-2 text-sm font-medium text-navy/80">
                Name
                <input
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-navy/10 bg-white/80 focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all font-normal text-charcoal"
                  placeholder="Your full name"
                  disabled={status === 'submitting'}
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-navy/80">
                Email
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-navy/10 bg-white/80 focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all font-normal text-charcoal"
                  placeholder="you@example.com"
                  disabled={status === 'submitting'}
                />
              </label>
            </div>
            <label className="flex flex-col gap-2 text-sm font-medium text-navy/80">
              Message
              <textarea
                name="message"
                required
                rows="5"
                className="w-full px-4 py-3 rounded-lg border border-navy/10 bg-white/80 focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all font-normal text-charcoal resize-none"
                placeholder="How can we collaborate?"
                disabled={status === 'submitting'}
              />
            </label>

            <div className="flex items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn-gold flex items-center justify-center gap-2 text-navy hover:text-white disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
                {!status && <Send size={18} />}
              </button>
              {status === 'success' && (
                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-sm text-emerald-700 font-medium"
                >
                  {successMessage}
                </motion.p>
              )}
              {status === 'error' && <p className="text-sm text-red-600 font-medium">{error}</p>}
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  )
}

export default Contact

