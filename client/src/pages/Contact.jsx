import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const [status, setStatus] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('');
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed to send message');
      setStatus('Message sent successfully!');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('Failed to send message. Please try again.');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-pink-50 via-fuchsia-50 to-white relative overflow-hidden">
      {/* Floating background shape */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 80 }}
        animate={{ opacity: 0.18, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="absolute -top-32 -left-32 w-[400px] h-[400px] bg-pink-200 rounded-full blur-3xl z-0"
      />
      <main className="flex-1 flex flex-col items-center justify-center w-[90vw] min-h-[90vh] max-w-4xl mx-auto py-12 px-4 relative z-10">
        <motion.h1
          className="text-4xl font-bold text-pink-600 mb-6 text-center"
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', bounce: 0.4, duration: 1 }}
        >
          Contact Us
        </motion.h1>
        <motion.p
          className="text-gray-700 mb-8 text-center max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          We'd love to hear from you! Fill out the form and our team will get back to you soon.
        </motion.p>
        <div className="w-full grid md:grid-cols-2 gap-12 items-center">
          <motion.form
            className="bg-white rounded-xl shadow p-6 flex flex-col gap-4"
            onSubmit={handleSubmit}
            initial={{ x: -60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2, type: 'spring', bounce: 0.2 }}
          >
            <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required className="px-4 py-2 rounded border focus:ring-2 focus:ring-pink-200 transition-all duration-200" />
            <input name="email" value={form.email} onChange={handleChange} placeholder="Your Email" type="email" required className="px-4 py-2 rounded border focus:ring-2 focus:ring-pink-200 transition-all duration-200" />
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Your Message" required className="px-4 py-2 rounded border focus:ring-2 focus:ring-pink-200 min-h-[100px] transition-all duration-200" />
            <motion.button
              type="submit"
              className="bg-pink-500 text-white py-2 rounded shadow hover:bg-pink-600 transition-transform font-semibold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              Send Message
            </motion.button>
            <AnimatePresence>
              {status && (
                <motion.div
                  className="text-center text-sm mt-2 text-pink-600"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.4 }}
                  key={status}
                >
                  {status}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
          <motion.div
            className="flex flex-col gap-6 items-center"
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3, type: 'spring', bounce: 0.2 }}
          >
            <div className="bg-white rounded-lg p-6 shadow w-full text-center">
              <h2 className="text-xl font-bold text-pink-600 mb-2">Store Info</h2>
              <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=80&q=80" alt="Store" className="rounded-full w-16 h-16 object-cover mx-auto mb-2 border-4 border-pink-100" />
              <p className="text-gray-700">123 Beauty Ave, Glam City, 12345</p>
              <p className="text-gray-700">Email: hello@glowcosmetics.com</p>
              <p className="text-gray-700">Phone: (123) 456-7890</p>
            </div>
            <div className="rounded-lg shadow-lg overflow-hidden w-full h-[180px]">
              <iframe
                title="Store Location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.5946%2C12.9716%2C77.5946%2C12.9716&amp;layer=mapnik"
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
} 