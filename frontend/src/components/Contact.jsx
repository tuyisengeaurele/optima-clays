import { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

const subjects = [
  'Product Enquiry',
  'Bulk Order / Quote',
  'Delivery Information',
  'Technical Question',
  'Other',
];

const info = [
  {
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
    label: 'Phone',
    value: '+250 788 640 901',
    href: 'tel:+250788640901',
  },
  {
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    label: 'Email',
    value: 'eureliemureke@gmail.com',
    href: 'mailto:eureliemureke@gmail.com',
  },
  {
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    label: 'Address',
    value: 'WQ78+8VQ, Nyamabuye, Rwanda',
    href: 'https://maps.google.com/?q=WQ78%2B8VQ+Nyamabuye+Rwanda',
  },
  {
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: 'Hours',
    value: 'Mon–Sat 7:00 AM – 6:00 PM',
    href: null,
  },
];

export default function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errMsg, setErrMsg] = useState('');

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('loading');
    setErrMsg('');
    try {
      const apiUrl = import.meta.env.VITE_API_URL || '';
      await axios.post(`${apiUrl}/api/contact`, form);
      setStatus('success');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrMsg(err?.response?.data?.error || 'Something went wrong. Please try again.');
    }
  };

  const inputClass = 'w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all duration-200 font-body bg-white';
  const inputStyle = { borderColor: '#E5E7EB', color: 'var(--dark)' };
  const focusStyle = { borderColor: 'var(--blue)', boxShadow: '0 0 0 3px rgba(30,122,194,0.12)' };

  return (
    <section id="contact" className="bg-white">
      <div className="container-custom py-20 md:py-28">
        <div className="text-center mb-14">
          <span className="section-tag">Contact Us</span>
          <h2 className="section-title mb-3">
            Let's talk about your <span style={{ color: 'var(--blue)' }}>project</span>
          </h2>
          <p className="text-sm max-w-md mx-auto" style={{ color: '#6B7280' }}>
            Get a quote, ask about stock, or arrange a site visit — we're ready to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

          {/* Info card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 rounded-2xl p-7 flex flex-col gap-6"
            style={{ background: 'var(--dark)', color: '#fff' }}
          >
            <div>
              <h3 className="font-head font-bold text-lg text-white mb-1">Get in touch</h3>
              <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
                Prefer a quick reply? Message us directly on WhatsApp.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {info.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--blue-light, #4FA0D8)' }}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-head font-semibold mb-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>
                      {item.label}
                    </p>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        className="text-sm font-medium transition-colors hover:text-white"
                        style={{ color: 'rgba(255,255,255,0.85)' }}>
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.85)' }}>{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/250788640901"
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-auto justify-center"
            >
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.134.557 4.135 1.535 5.876L.057 23.629a.5.5 0 00.614.614l5.753-1.478A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 flex flex-col gap-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-head font-semibold mb-1.5" style={{ color: 'var(--dark)' }}>
                  Name <span style={{ color: 'var(--orange)' }}>*</span>
                </label>
                <input
                  name="name" value={form.name} onChange={handleChange}
                  required placeholder="Your full name"
                  className={inputClass} style={inputStyle}
                  onFocus={e => Object.assign(e.target.style, focusStyle)}
                  onBlur={e => Object.assign(e.target.style, inputStyle)}
                />
              </div>
              <div>
                <label className="block text-xs font-head font-semibold mb-1.5" style={{ color: 'var(--dark)' }}>
                  Email <span style={{ color: 'var(--orange)' }}>*</span>
                </label>
                <input
                  name="email" type="email" value={form.email} onChange={handleChange}
                  required placeholder="your@email.com"
                  className={inputClass} style={inputStyle}
                  onFocus={e => Object.assign(e.target.style, focusStyle)}
                  onBlur={e => Object.assign(e.target.style, inputStyle)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-head font-semibold mb-1.5" style={{ color: 'var(--dark)' }}>Phone</label>
                <input
                  name="phone" value={form.phone} onChange={handleChange}
                  placeholder="+250 7xx xxx xxx"
                  className={inputClass} style={inputStyle}
                  onFocus={e => Object.assign(e.target.style, focusStyle)}
                  onBlur={e => Object.assign(e.target.style, inputStyle)}
                />
              </div>
              <div>
                <label className="block text-xs font-head font-semibold mb-1.5" style={{ color: 'var(--dark)' }}>Subject</label>
                <select
                  name="subject" value={form.subject} onChange={handleChange}
                  className={inputClass} style={{ ...inputStyle, cursor: 'pointer' }}
                  onFocus={e => Object.assign(e.target.style, focusStyle)}
                  onBlur={e => Object.assign(e.target.style, inputStyle)}
                >
                  <option value="">Select a subject</option>
                  {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-head font-semibold mb-1.5" style={{ color: 'var(--dark)' }}>
                Message <span style={{ color: 'var(--orange)' }}>*</span>
              </label>
              <textarea
                name="message" value={form.message} onChange={handleChange}
                required rows={5} placeholder="Tell us about your project or enquiry..."
                className={inputClass} style={{ ...inputStyle, resize: 'none' }}
                onFocus={e => Object.assign(e.target.style, focusStyle)}
                onBlur={e => Object.assign(e.target.style, inputStyle)}
              />
            </div>

            {status === 'error' && (
              <p className="text-sm px-4 py-3 rounded-xl" style={{ background: 'rgba(220,38,38,0.08)', color: '#DC2626' }}>
                {errMsg}
              </p>
            )}

            {status === 'success' && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm px-4 py-3 rounded-xl flex items-center gap-2"
                style={{ background: 'rgba(16,185,129,0.08)', color: '#059669' }}
              >
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                Message sent! We'll get back to you shortly.
              </motion.p>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn-blue mt-1 justify-center disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? (
                <>
                  <svg className="animate-spin" width="16" height="16" fill="none" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="32" strokeDashoffset="8" />
                  </svg>
                  Sending…
                </>
              ) : (
                <>
                  Send Message
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                  </svg>
                </>
              )}
            </button>
          </motion.form>

        </div>
      </div>
    </section>
  );
}
