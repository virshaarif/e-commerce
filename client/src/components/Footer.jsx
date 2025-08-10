import React from 'react';
import { FaInstagram, FaTwitter, FaFacebook } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-pink-50 via-fuchsia-50 to-white mt-10 py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2 text-xs md:text-sm">
        {/* Logo */}
        <div className="flex items-center gap-2 text-lg font-extrabold text-pink-500">
          <span className="bg-gradient-to-r from-pink-400 to-pink-200 rounded-full w-7 h-7 flex items-center justify-center text-white text-base">💄</span>
          GlowCosmetics
        </div>
        {/* Socials */}
        <div className="flex gap-3">
          <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-pink-400 hover:text-pink-600 text-lg transition"><FaInstagram /></a>
          <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-pink-400 hover:text-pink-600 text-lg transition"><FaTwitter /></a>
          <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-pink-400 hover:text-pink-600 text-lg transition"><FaFacebook /></a>
        </div>
        {/* Copyright & Developer */}
        <div className="text-gray-400 text-xs text-center md:text-right">
          &copy; {new Date().getFullYear()} GlowCosmetics. Developed by <a href="mailto:virshaarif59@gmail.com" className="text-pink-500 hover:underline">virshaarif59@gmail.com</a>
        </div>
      </div>
    </footer>
  );
} 
