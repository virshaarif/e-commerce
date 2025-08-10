import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function Home() {
  // Section refs for scroll navigation
  const aboutRef = useRef(null);
  const contactRef = useRef(null);
  const productsRef = useRef(null);
  const testimonialsRef = useRef(null);

  // Contact form state and logic for Home page
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState('');
  const handleContactChange = (e) => setContactForm({ ...contactForm, [e.target.name]: e.target.value });
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactStatus('');
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm),
      });
      if (!res.ok) throw new Error('Failed to send message');
      setContactStatus('Message sent successfully!');
      setContactForm({ name: '', email: '', message: '' });
    } catch (err) {
      setContactStatus('Failed to send message. Please try again.');
    }
  };

  return (
      <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[500px] flex items-center justify-center bg-gradient-to-br from-pink-100 via-pink-200 to-white">
        {/* Decorative shapes */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-pink-300 opacity-30 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-pink-100 opacity-40 rounded-full blur-3xl animate-float-slower" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 py-16 px-4 w-full max-w-6xl mx-auto">
          {/* Text */}
          <div className="flex-1 text-center md:text-left">
            <motion.h1
              initial={{ y: -80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', bounce: 0.45, duration: 1.1, delay: 0.1 }}
              className="text-5xl md:text-6xl font-extrabold text-pink-600 mb-4 drop-shadow-lg"
            >
              Glow With Confidence
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: 'easeInOut' }}
              className="text-lg md:text-2xl text-gray-700 mb-8"
            >
              Discover cruelty-free, luxury cosmetics for every skin tone. Shine bright, feel beautiful, and express your unique style.
            </motion.p>
            <motion.a
              href="#products"
              initial={{ x: -60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9, ease: 'easeInOut' }}
              className="inline-block bg-gradient-to-r from-pink-400 to-pink-500 text-white px-8 py-3 rounded-full shadow-lg font-bold text-lg hover:scale-105 transition-transform"
            >
              Shop Now
            </motion.a>
          </div>
          {/* Hero Image */}
          <motion.div
            className="flex-1 flex justify-center"
            initial={{ x: 80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1.1, ease: 'easeInOut' }}
          >
            <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80" alt="Cosmetics Model" className="rounded-3xl shadow-2xl w-80 h-96 object-cover border-4 border-blue-200" />
          </motion.div>
        </div>
      </section>
      {/* About Section */}
      <section id="about" ref={aboutRef} className="py-20 px-4 bg-gradient-to-br from-blue-50 via-fuchsia-50 to-white rounded-3xl shadow-xl max-w-6xl mx-auto my-16">
        <h2 className="text-4xl font-bold text-primary mb-4 text-center">About Us</h2>
        <p className="max-w-2xl mx-auto text-gray-700 text-lg mb-10">GlowCosmetics is dedicated to empowering beauty and confidence with cruelty-free, high-quality products. Our mission is to make every person feel radiant, inside and out.</p>
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform">
            <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=120&q=80" alt="Mission" className="rounded-full w-20 h-20 object-cover mb-2 border-4 border-blue-100" />
            <h3 className="font-bold text-primary mb-1">Our Mission</h3>
            <p className="text-gray-600">To inspire confidence and self-love through beauty that cares for you and the planet.</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform">
            <img src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=120&q=80" alt="Values" className="rounded-full w-20 h-20 object-cover mb-2 border-4 border-blue-100" />
            <h3 className="font-bold text-primary mb-1">Our Values</h3>
            <p className="text-gray-600">Cruelty-free, vegan, and eco-friendly. We believe in beauty with a conscience.</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform">
            <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=120&q=80" alt="Promise" className="rounded-full w-20 h-20 object-cover mb-2 border-4 border-blue-100" />
            <h3 className="font-bold text-primary mb-1">Our Promise</h3>
            <p className="text-gray-600">Premium quality, innovative formulas, and a community that celebrates you.</p>
          </div>
        </div>
        <h2 className="text-2xl font-bold text-primary mb-4 text-center">Meet Our Team</h2>
        <div className="flex flex-col md:flex-row justify-center gap-8">
          <div className="bg-blue-100 rounded-2xl p-4 flex flex-col items-center shadow-lg hover:scale-105 transition-transform">
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Anna" className="rounded-full mb-2 w-24 h-24 object-cover border-4 border-blue-200" />
            <div className="font-semibold">Anna Lee</div>
            <div className="text-primary text-sm">Founder & CEO</div>
          </div>
          <div className="bg-blue-100 rounded-2xl p-4 flex flex-col items-center shadow-lg hover:scale-105 transition-transform">
            <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="Sara" className="rounded-full mb-2 w-24 h-24 object-cover border-4 border-blue-200" />
            <div className="font-semibold">Sara Kim</div>
            <div className="text-primary text-sm">Head of Product</div>
          </div>
          <div className="bg-blue-100 rounded-2xl p-4 flex flex-col items-center shadow-lg hover:scale-105 transition-transform">
            <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Jade" className="rounded-full mb-2 w-24 h-24 object-cover border-4 border-blue-200" />
            <div className="font-semibold">Jade Patel</div>
            <div className="text-primary text-sm">Community Lead</div>
          </div>
        </div>
      </section>
      {/* Products Section */}
      <section id="products" ref={productsRef} className="py-20 px-4 bg-gradient-to-br from-fuchsia-50 via-pink-50 to-white rounded-3xl shadow-xl max-w-6xl mx-auto my-16">
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Demo Product Cards */}
          <div className="bg-white border border-blue-100 p-5 rounded-2xl shadow-lg flex flex-col items-center hover:scale-105 transition-transform">
            <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=150&q=80" alt="Lipstick" className="rounded-lg mb-2 w-24 h-24 object-cover" />
            <h3 className="mt-2 font-semibold text-lg">Lipstick</h3>
            <p className="text-primary font-bold">$10.00</p>
          </div>
          <div className="bg-white border border-blue-100 p-5 rounded-2xl shadow-lg flex flex-col items-center hover:scale-105 transition-transform">
            <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=150&q=80" alt="Foundation" className="rounded-lg mb-2 w-24 h-24 object-cover" />
            <h3 className="mt-2 font-semibold text-lg">Foundation</h3>
            <p className="text-primary font-bold">$25.00</p>
          </div>
          <div className="bg-white border border-blue-100 p-5 rounded-2xl shadow-lg flex flex-col items-center hover:scale-105 transition-transform">
            <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80" alt="Highlighter" className="rounded-lg mb-2 w-24 h-24 object-cover" />
            <h3 className="mt-2 font-semibold text-lg">Highlighter</h3>
            <p className="text-primary font-bold">$18.00</p>
          </div>
          <div className="bg-white border border-blue-100 p-5 rounded-2xl shadow-lg flex flex-col items-center hover:scale-105 transition-transform">
            <img src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=150&q=80" alt="Eyeshadow" className="rounded-lg mb-2 w-24 h-24 object-cover" />
            <h3 className="mt-2 font-semibold text-lg">Eyeshadow</h3>
            <p className="text-primary font-bold">$12.75</p>
          </div>
        </div>
      </section>
      {/* Testimonials Section */}
      <section id="testimonials" ref={testimonialsRef} className="py-20 px-4 bg-gradient-to-br from-blue-50 via-fuchsia-50 to-white rounded-3xl shadow-xl max-w-6xl mx-auto my-16">
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">What Our Customers Say</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center hover:scale-105 transition-transform">
            <img src="https://randomuser.me/api/portraits/women/32.jpg" alt="Priya S." className="rounded-full w-16 h-16 object-cover mb-2 border-4 border-blue-100" />
            <p className="text-gray-700 mb-2">“Absolutely love the lipstick shades! They last all day and feel so smooth.”</p>
            <div className="font-semibold text-primary">— Priya S.</div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center hover:scale-105 transition-transform">
            <img src="https://randomuser.me/api/portraits/women/45.jpg" alt="Emily R." className="rounded-full w-16 h-16 object-cover mb-2 border-4 border-blue-100" />
            <p className="text-gray-700 mb-2">“The foundation matches my skin perfectly. I get compliments all the time!”</p>
            <div className="font-semibold text-primary">— Emily R.</div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center hover:scale-105 transition-transform">
            <img src="https://randomuser.me/api/portraits/women/50.jpg" alt="Sara K." className="rounded-full w-16 h-16 object-cover mb-2 border-4 border-blue-100" />
            <p className="text-gray-700 mb-2">“Fast shipping and beautiful packaging. Will buy again!”</p>
            <div className="font-semibold text-primary">— Sara K.</div>
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" ref={contactRef} className="py-20 px-4 bg-gradient-to-br from-fuchsia-50 via-pink-50 to-white rounded-3xl shadow-xl max-w-6xl mx-auto my-16">
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">Contact Us</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gray-700 mb-6">We'd love to hear from you! Fill out the form and our team will get back to you soon.</p>
            <form className="bg-white rounded-2xl shadow-lg p-8 flex flex-col gap-4" onSubmit={handleContactSubmit}>
              <input name="name" value={contactForm.name} onChange={handleContactChange} placeholder="Your Name" required className="px-4 py-2 rounded border focus:ring-2 focus:ring-primary" />
              <input name="email" value={contactForm.email} onChange={handleContactChange} placeholder="Your Email" type="email" required className="px-4 py-2 rounded border focus:ring-2 focus:ring-primary" />
              <textarea name="message" value={contactForm.message} onChange={handleContactChange} placeholder="Your Message" required className="px-4 py-2 rounded border focus:ring-2 focus:ring-primary min-h-[100px]" />
              <button type="submit" className="bg-pink-500 text-white py-2 rounded shadow hover:bg-pink-600 transition">Send Message</button>
              {contactStatus && <div className="text-center text-sm mt-2 text-pink-600">{contactStatus}</div>}
            </form>
          </div>
          <div className="flex flex-col gap-6 items-center">
            <div className="bg-blue-100 rounded-2xl p-6 shadow-lg w-full text-center">
              <h2 className="text-xl font-bold text-primary mb-2">Store Info</h2>
              <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=80&q=80" alt="Store" className="rounded-full w-16 h-16 object-cover mx-auto mb-2 border-4 border-blue-100" />
              <p className="text-gray-700">123 Beauty Ave, Glam City, 12345</p>
              <p className="text-gray-700">Email: hello@glowcosmetics.com</p>
              <p className="text-gray-700">Phone: (123) 456-7890</p>
            </div>
            {/* Replace the placeholder map with a real map embed */}
            <div className="rounded-lg shadow-lg overflow-hidden w-full h-[180px]">
              <iframe
                title="Store Location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.5946%2C12.9716%2C77.5946%2C12.9716&amp;layer=mapnik"
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
              ></iframe>
      </div>
          </div>
        </div>
      </section>
    </div>
  );
}
