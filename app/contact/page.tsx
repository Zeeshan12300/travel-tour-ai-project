'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to an API
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FBF7EE]">
      {/* Hero */}
      <div className="bg-[#01411C] pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#C9A84C] font-sans text-sm tracking-widest uppercase font-semibold block mb-4">
            Get In Touch
          </span>
          <h1 className="font-display text-5xl lg:text-6xl font-bold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-white/70 text-lg font-sans max-w-xl mx-auto">
            Have a question about traveling to Pakistan? Want to collaborate? We&apos;d love to hear from you.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1">
            <h2 className="font-display text-2xl font-bold text-[#0A1628] mb-6">
              Our Information
            </h2>
            <div className="space-y-5">
              {[
                { icon: MapPin, label: 'Location', value: 'Islamabad, Pakistan' },
                { icon: Mail, label: 'Email', value: 'zeeshansialvi321@gmail.com' },
                { icon: Phone, label: 'Phone', value: '+92 315 4812662' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-4">
                  <div className="w-10 h-10 bg-[#01411C] rounded-xl flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#C9A84C]" />
                  </div>
                  <div>
                    <p className="text-xs font-sans text-gray-400 mb-0.5">{label}</p>
                    <p className="font-sans font-medium text-gray-800">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-[#01411C] rounded-2xl">
              <h3 className="font-display text-white font-bold text-lg mb-2">
                Quick Travel Questions?
              </h3>
              <p className="text-white/70 font-sans text-sm leading-relaxed">
                Use our AI Travel Guide chatbot (bottom right corner) for instant answers about destinations, best seasons, and travel tips!
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-md p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle className="w-16 h-16 text-[#01411C] mx-auto mb-4" />
                  <h3 className="font-display text-2xl font-bold text-[#0A1628] mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-gray-600 font-sans">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours, In sha Allah.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                    className="mt-6 text-[#01411C] font-sans font-semibold hover:text-[#C9A84C] transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-bold text-[#0A1628] mb-6">
                    Send a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-sans font-medium text-gray-700 mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl font-sans text-sm focus:outline-none focus:border-[#01411C] bg-[#FBF7EE] transition-colors"
                          placeholder="e.g. Ali Ahmad"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-sans font-medium text-gray-700 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl font-sans text-sm focus:outline-none focus:border-[#01411C] bg-[#FBF7EE] transition-colors"
                          placeholder="ali@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-sans font-medium text-gray-700 mb-1.5">
                        Subject *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl font-sans text-sm focus:outline-none focus:border-[#01411C] bg-[#FBF7EE] transition-colors"
                        placeholder="e.g. Trip Planning to Hunza"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-sans font-medium text-gray-700 mb-1.5">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl font-sans text-sm focus:outline-none focus:border-[#01411C] bg-[#FBF7EE] transition-colors resize-none"
                        placeholder="Tell us what you need..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#01411C] hover:bg-[#025d28] text-white py-4 rounded-xl font-sans font-bold tracking-wide transition-colors flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
