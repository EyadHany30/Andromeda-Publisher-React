import React, { useState } from 'react';

const contactInfo = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: 'Our Office',
    content: <>London, United Kingdom<br />178, Merton High Street, SW19 1AY</>,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: 'Our Office',
    content: 'Cairo, Egypt',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    title: 'Phone Numbers',
    content: '+44 756 3250 142 (UK)',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    title: 'Email Address',
    content: <>executive_director<br />@andromedapublisher.org</>,
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'Working Hours',
    content: 'Sunday – Thursday: 9:00 AM – 5:00 PM',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ firstname: '', lastname: '', email: '', phone: '', subject: '', journals: '', service: '', message: '' });
  const [status, setStatus] = useState(null); // { type: 'success'|'error', text: '' }
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => data.append(k, v));
      const res = await fetch('/contact_handler.php', { method: 'POST', body: data });
      const json = await res.json();
      setStatus({ type: json.success ? 'success' : 'error', text: json.message });
      if (json.success) setForm({ firstname: '', lastname: '', email: '', phone: '', subject: '', journals: '', service: '', message: '' });
    } catch {
      setStatus({ type: 'error', text: 'Network error. Please check your connection and try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="py-16">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h2 className="section-title">Get In Touch</h2>
            <p className="text-gray-600 mb-8">We're here to answer your questions and discuss your needs.</p>
            <div className="flex flex-col gap-4">
              {contactInfo.map((item, i) => (
                <div key={i} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="w-12 h-12 bg-[#750000]/10 rounded-xl flex items-center justify-center text-[#750000] shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1a1a2e] text-sm mb-0.5">{item.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8">
              <h2 className="text-2xl font-bold text-[#1a1a2e] mb-1">Send Us A Message</h2>
              <p className="text-gray-500 text-sm mb-7">Fill out the form below and we'll get back to you as soon as possible.</p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Name row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[{ id: 'firstname', label: 'First Name *', type: 'text', required: true },
                    { id: 'lastname', label: 'Last Name *', type: 'text', required: true }].map(f => (
                    <div key={f.id}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                      <input type={f.type} name={f.id} value={form[f.id]} onChange={handleChange} required={f.required}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#750000]/30 focus:border-[#750000] transition-colors" />
                    </div>
                  ))}
                </div>

                {/* Email / Phone row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#750000]/30 focus:border-[#750000] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#750000]/30 focus:border-[#750000] transition-colors" />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
                  <select name="subject" value={form.subject} onChange={handleChange} required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#750000]/30 focus:border-[#750000] transition-colors bg-white">
                    <option value="">Select Subject</option>
                    <option value="journals">Journals</option>
                    <option value="books">Books</option>
                    <option value="academic-service">Academic Service</option>
                    <option value="conferences">Conferences &amp; Events</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Conditional: Journals */}
                {form.subject === 'journals' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Journals *</label>
                    <select name="journals" value={form.journals} onChange={handleChange} required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#750000]/30 focus:border-[#750000] transition-colors bg-white">
                      <option value="">Select Journal</option>
                      {['AWL', 'SEAS', 'JAIS', 'PHEP', 'JMLFS', 'TTP'].map(j => <option key={j} value={j}>{j}</option>)}
                    </select>
                  </div>
                )}

                {/* Conditional: Academic Service */}
                {form.subject === 'academic-service' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Academic Service</label>
                    <select name="service" value={form.service} onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#750000]/30 focus:border-[#750000] transition-colors bg-white">
                      <option value="">Select Service</option>
                      <option value="language-editing">Language Editing</option>
                      <option value="formatting">Manuscript Formatting</option>
                      <option value="translation">Academic Translation</option>
                    </select>
                  </div>
                )}

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={5}
                    placeholder="Tell us about your message..."
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#750000]/30 focus:border-[#750000] transition-colors resize-none" />
                </div>

                {/* Status */}
                {status && (
                  <div className={`rounded-lg px-4 py-3 text-sm font-medium ${status.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                    {status.text}
                  </div>
                )}

                <button type="submit" disabled={loading}
                  className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                  {loading ? <><i className="fas fa-spinner fa-spin" /> Sending…</> : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
