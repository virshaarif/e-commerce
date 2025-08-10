import React from 'react';

export default function About() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-pink-50 via-fuchsia-50 to-white">
      <main className="flex-1 flex flex-col items-center justify-center w-[90vw] min-h-[90vh] max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold text-pink-600 mb-6 text-center">About GlowCosmetics</h1>
        <p className="text-lg text-gray-700 mb-8 text-center max-w-2xl">
          GlowCosmetics is dedicated to empowering beauty and confidence with cruelty-free, high-quality products. Our mission is to make every person feel radiant, inside and out.
        </p>
        <div className="grid md:grid-cols-3 gap-8 mb-12 w-full">
          <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform">
            <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=120&q=80" alt="Mission" className="rounded-full w-20 h-20 object-cover mb-2 border-4 border-pink-100" />
            <h3 className="font-bold text-pink-500 mb-1">Our Mission</h3>
            <p className="text-gray-600 text-center">To inspire confidence and self-love through beauty that cares for you and the planet.</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform">
            <img src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=120&q=80" alt="Values" className="rounded-full w-20 h-20 object-cover mb-2 border-4 border-gray-200" />
            <h3 className="font-bold text-black mb-1">Our Values</h3>
            <p className="text-gray-600 text-center">Cruelty-free, vegan, and eco-friendly. We believe in beauty with a conscience.</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform">
            <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=120&q=80" alt="Promise" className="rounded-full w-20 h-20 object-cover mb-2 border-4 border-gray-200" />
            <h3 className="font-bold text-black mb-1">Our Promise</h3>
            <p className="text-gray-600 text-center">Premium quality, innovative formulas, and a community that celebrates you.</p>
          </div>
        </div>
        <h2 className="text-2xl font-bold text-black mb-4 text-center">Meet Our Team</h2>
        <div className="flex flex-col md:flex-row justify-center gap-8 w-full">
          <div className="bg-white rounded-lg p-4 flex flex-col items-center shadow">
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Anna" className="rounded-full mb-2 w-24 h-24 object-cover border-4 border-gray-200" />
            <div className="font-semibold">Anna Lee</div>
            <div className="text-black text-sm">Founder & CEO</div>
          </div>
          <div className="bg-white rounded-lg p-4 flex flex-col items-center shadow">
            <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="Sara" className="rounded-full mb-2 w-24 h-24 object-cover border-4 border-gray-200" />
            <div className="font-semibold">Sara Kim</div>
            <div className="text-black text-sm">Head of Product</div>
          </div>
          <div className="bg-white rounded-lg p-4 flex flex-col items-center shadow">
            <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Jade" className="rounded-full mb-2 w-24 h-24 object-cover border-4 border-gray-200" />
            <div className="font-semibold">Jade Patel</div>
            <div className="text-black text-sm">Community Lead</div>
          </div>
        </div>
      </main>
    </div>
  );
} 