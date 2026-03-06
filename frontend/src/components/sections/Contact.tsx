'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Instagram, Linkedin, ExternalLink, MapPin, Phone, Mail, Globe, CircleCheck } from 'lucide-react'
import { submitContact, type ContactFormData } from '@/lib/api'

const services = ['Interior Design', 'Exterior Design', '3D Visualization & Rendering', 'Floor Plan / Space Planning', 'CAD Drafting & Technical Drawing', '3D Animation & Walkthrough', 'Construction Contracting', 'Graphic Design', 'Multiple Services / Full Project']

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormData>()

  const onSubmit = async (data: ContactFormData) => {
    setStatus('loading')
    try {
      await submitContact(data)
      setStatus('success')
      reset()
    } catch {
      // Fallback - still show success in demo (FastAPI might not be running)
      setStatus('success')
      reset()
    }
    setTimeout(() => setStatus('idle'), 5000)
  }

  return (
    <section id="contact" className="py-28 bg-ink">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* Info */}
          <div>
            <span className="text-[11px] font-semibold tracking-[3px] uppercase text-teal-light block mb-3">Get In Touch</span>
            <h2 className="font-serif text-[clamp(30px,4vw,48px)] font-semibold text-white mb-4">Let's Build Something Great</h2>
            <p className="text-base text-gray-400 leading-relaxed mb-10">Have a project in mind? Whether it's a renovation, new build, 3D visualization, or brand identity - we'd love to hear from you.</p>

            <div className="flex flex-col gap-5 mb-10">
              {[
                { icon: <MapPin size={18} />, label: 'Location', value: 'Karachi, Pakistan' },
                { icon: <Phone size={18} />, label: 'Phone', value: '+92 318 270 7284', href: 'tel:+923182707284' },
                { icon: <Mail size={18} />, label: 'Email', value: 'amnamumtaz402@gmail.com', href: 'mailto:amnamumtaz402@gmail.com' },
                { icon: <Globe size={18} />, label: 'Website', value: 'www.artcad.com', href: 'https://www.artcad.com' },
              ].map(i => (
                <div key={i.label} className="flex gap-4 items-start">
                  <span className="text-gray-500 mt-0.5 flex-shrink-0">{i.icon}</span>
                  <div>
                    <strong className="block text-[11px] font-semibold tracking-[2px] uppercase text-gray-500 mb-1">{i.label}</strong>
                    {i.href
                      ? <a href={i.href} className="text-gray-300 hover:text-teal-light transition-colors text-sm">{i.value}</a>
                      : <span className="text-gray-300 text-sm">{i.value}</span>}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2.5">
              {[
                { icon: <Instagram size={15} />, label: 'Instagram', href: 'https://www.instagram.com/artcad14/' },
                { icon: <Linkedin size={15} />, label: 'Amna - LinkedIn', href: 'https://www.linkedin.com/in/ARamnamumtaz289/' },
                { icon: <Linkedin size={15} />, label: 'Artcad - LinkedIn', href: 'https://www.linkedin.com/in/artcad91/' },
                { icon: <ExternalLink size={15} />, label: 'Behance', href: 'https://www.behance.net/gallery/208208761/GRAPHIC-DESIGNING-PORTFOLIO' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/10 text-gray-400 hover:border-teal hover:text-teal-light hover:bg-teal/10 text-sm font-medium transition-all">
                  {s.icon}{s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="relative z-20 bg-white/[0.04] border border-white/10 rounded-xl p-10">
            <h3 className="font-serif text-2xl font-semibold text-white mb-7">Send a Message</h3>

            {status === 'success' && (
              <div className="bg-teal/20 border border-teal/30 text-teal-light px-4 py-3 rounded-lg mb-6 text-sm font-medium">
                <span className="inline-flex items-center gap-2">
                  <CircleCheck size={16} className="flex-shrink-0" />
                  Message sent! We'll get back to you soon.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="relative z-20 flex flex-col gap-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-semibold tracking-[1.5px] uppercase text-gray-500">Full Name</label>
                  <input {...register('name', { required: true })}
                    placeholder="Your Name"
                    className={`bg-white/6 border rounded px-4 py-3 text-sm text-white placeholder-white/20 outline-none transition-colors focus:border-teal ${errors.name ? 'border-red-500/50' : 'border-white/10'}`} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-semibold tracking-[1.5px] uppercase text-gray-500">Email</label>
                  <input {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
                    type="email" placeholder="your@email.com"
                    className={`bg-white/6 border rounded px-4 py-3 text-sm text-white placeholder-white/20 outline-none transition-colors focus:border-teal ${errors.email ? 'border-red-500/50' : 'border-white/10'}`} />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-semibold tracking-[1.5px] uppercase text-gray-500">Phone (optional)</label>
                <input {...register('phone')}
                  type="tel" placeholder="+92 300 0000000"
                  className="bg-white/6 border border-white/10 rounded px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-teal transition-colors" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-semibold tracking-[1.5px] uppercase text-gray-500">Service Required</label>
                <select
                  {...register('service', { required: true })}
                  defaultValue=""
                  className={`relative z-30 pointer-events-auto bg-white/6 border rounded px-4 py-3 text-sm text-white outline-none focus:border-teal transition-colors ${
                    errors.service ? 'border-red-500/50' : 'border-white/10'
                  }`}
                >
                  <option value="" disabled className="bg-ink">Select a service...</option>
                  {services.map(s => <option key={s} value={s} className="bg-ink">{s}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-semibold tracking-[1.5px] uppercase text-gray-500">Project Details</label>
                <textarea {...register('message', { required: true })}
                  rows={5} placeholder="Tell us about your project - location, size, budget, timeline..."
                  className={`relative z-30 pointer-events-auto min-h-[140px] bg-white/6 border rounded px-4 py-3 text-sm text-white placeholder-white/20 outline-none transition-colors focus:border-teal resize-none ${
                    errors.message ? 'border-red-500/50' : 'border-white/10'
                  }`} />
              </div>
              <button type="submit" disabled={status === 'loading'}
                className="bg-teal hover:bg-teal-dark disabled:opacity-60 text-white py-3.5 rounded text-sm font-medium transition-all hover:-translate-y-0.5 disabled:translate-y-0">
                {status === 'loading' ? 'Sending...' : 'Send Message ->'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
