import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function UserAuth() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    if (isAdmin) {
      // Admin login
      try {
        const res = await fetch('http://localhost:5000/api/auth/admin-login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: form.email, password: form.password }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Admin login failed');
        localStorage.setItem('admin-token', data.token);
        localStorage.setItem('role', 'admin');
        navigate('/admin');
      } catch (err) {
        setError(err.message);
      }
    } else {
      // Customer login (email only)
      if (!form.email) {
        setError('Please enter your email');
        return;
      }
      localStorage.setItem('userEmail', form.email);
      localStorage.setItem('role', 'customer');
      navigate('/');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-pink-50 via-fuchsia-50 to-white justify-center items-center">
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8 w-full max-w-sm flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-pink-600 mb-2 text-center">{isAdmin ? 'Admin Login' : 'Customer Login'}</h2>
        {error && <div className="text-red-500 text-center text-sm mb-2">{error}</div>}
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="px-4 py-2 rounded border focus:ring-2 focus:ring-pink-200"
          required
        />
        {isAdmin && (
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="px-4 py-2 rounded border focus:ring-2 focus:ring-pink-200"
            required
          />
        )}
        <button type="submit" className="bg-pink-500 text-white py-2 rounded shadow hover:bg-pink-600 transition font-semibold">Login</button>
        <button
          type="button"
          className="text-pink-500 hover:underline text-sm mt-2"
          onClick={() => setIsAdmin((prev) => !prev)}
        >
          {isAdmin ? 'Login as Customer' : 'Login as Admin'}
        </button>
      </form>
    </div>
  );
} 