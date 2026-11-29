"use client";
// Contact page — Client Component karena mengandung form interaktif

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-black mb-4">Hubungi Kami</h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          Ada pertanyaan tentang produk atau ingin custom build? Tim kami siap membantu!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
        {/* Info kontak */}
        <div className="md:col-span-2 space-y-5">
          {[
            { icon: "📧", label: "Email", value: "info@gamingrig.id" },
            { icon: "📱", label: "WhatsApp", value: "+62 812-3456-7890" },
            { icon: "📍", label: "Lokasi", value: "Bandung, Jawa Barat" },
            { icon: "🕐", label: "Jam Operasional", value: "Senin–Sabtu, 09.00–18.00" },
          ].map((item) => (
            <div key={item.label} className="bg-gray-900 border border-gray-700 rounded-2xl p-5 flex items-start gap-4">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">{item.label}</p>
                <p className="text-sm text-gray-200 font-medium mt-0.5">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="md:col-span-3 bg-gray-900 border border-gray-700 rounded-3xl p-8">
          {submitted ? (
            <div className="text-center py-8">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-2xl font-bold mb-2">Pesan Terkirim!</h2>
              <p className="text-gray-400 mb-6">
                Terima kasih, {form.name}! Kami akan menghubungi kamu dalam 1×24 jam.
              </p>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                className="px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-colors"
              >
                Kirim Pesan Lagi
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="text-xl font-bold mb-6">Kirim Pesan</h2>
              {[
                { id: "name", label: "Nama Lengkap", type: "text", placeholder: "Nama kamu" },
                { id: "email", label: "Email", type: "email", placeholder: "email@kamu.com" },
                { id: "subject", label: "Subjek", type: "text", placeholder: "Topik pesan" },
              ].map((field) => (
                <div key={field.id}>
                  <label className="block text-sm text-gray-400 mb-1.5">{field.label}</label>
                  <input
                    type={field.type}
                    required
                    placeholder={field.placeholder}
                    value={form[field.id as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Pesan</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tulis pesanmu di sini..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-purple-500/25 hover:-translate-y-0.5"
              >
                Kirim Pesan →
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
