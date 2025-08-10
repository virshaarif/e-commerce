import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaInstagram, FaTwitter, FaFacebook } from 'react-icons/fa';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [role, setRole] = useState(null);

  useEffect(() => {
    setRole(localStorage.getItem('role'));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('role');
    localStorage.removeItem('admin-token');
    localStorage.removeItem('userEmail');
    window.location.href = '/';
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Shop" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
    { to: "/cart", label: "Cart" },
  ];
  if (role === 'admin') {
    navLinks.push({ to: "/admin", label: "Admin Panel" });
  } else {
    navLinks.push({ to: "/login", label: "Login" });
  }

  return (
    <nav className="bg-white/80 backdrop-blur shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold text-pink-500 tracking-tight">
          <span className="bg-gradient-to-r from-pink-400 to-pink-200 rounded-full w-10 h-10 flex items-center justify-center text-white text-2xl">💄</span>
          GlowCosmetics
        </Link>
        <div className="hidden md:flex gap-6 items-center">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `font-medium transition text-gray-700 hover:text-pink-500 ${isActive ? 'text-pink-600 underline' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          {role && (
            <button onClick={handleLogout} className="ml-4 text-pink-500 hover:underline text-sm">Logout</button>
          )}
        </div>
        {/* Socials */}
       
        {/* Mobile menu button */}
        <button
          className="md:hidden flex items-center text-pink-500 text-3xl focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="material-icons">{menuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>
      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white/95 shadow px-4 pb-4 flex flex-col gap-3 animate-fade-in-down">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `font-medium transition text-gray-700 hover:text-pink-500 ${isActive ? 'text-pink-600 underline' : ''}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
