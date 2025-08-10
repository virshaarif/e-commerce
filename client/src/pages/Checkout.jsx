import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cartItems } = useCart();
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.qty, 0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('userToken'); // Adjust if you use a different key
      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          userName: form.name,
          email: form.email,
          address: form.address + ', ' + form.city,
          products: cartItems.map((item) => ({
            productId: item.productId || item._id || item.id,
            name: item.name,
            price: item.price,
            qty: item.qty,
            image: item.image,
          })),
          totalAmount: totalPrice
        })
      });
      if (!res.ok) throw new Error('Order failed');
      alert('Order placed!');
      // Optionally clear cart here
      // window.location.href = '/';
      navigate('/');
    } catch (err) {
      alert('Order failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 mt-8 bg-white rounded-lg shadow-lg flex flex-col md:flex-row gap-8">
      <form className="flex-1" onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold mb-6 text-pink-600">Checkout</h2>
        <div className="mb-4">
          <label className="block mb-1 font-medium">Name</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} required className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-pink-200" />
        </div>
        <div className="mb-4">
          <label className="block mb-1 font-medium">Email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-pink-200" />
        </div>
        <div className="mb-4">
          <label className="block mb-1 font-medium">Address</label>
          <input type="text" name="address" value={form.address} onChange={handleChange} required className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-pink-200" />
        </div>
        <div className="mb-6">
          <label className="block mb-1 font-medium">City</label>
          <input type="text" name="city" value={form.city} onChange={handleChange} required className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-pink-200" />
        </div>
        <button type="submit" className="w-full bg-pink-500 text-white py-2 rounded shadow hover:bg-pink-600 transition" disabled={loading}>{loading ? 'Placing Order...' : 'Place Order'}</button>
      </form>
      <div className="flex-1 bg-pink-50 p-6 rounded-lg">
        <h3 className="text-xl font-semibold mb-4 text-pink-600">Order Summary</h3>
        {cartItems.length === 0 ? (
          <div className="text-gray-500">Your cart is empty.</div>
        ) : (
          <ul className="mb-4">
            {cartItems.map((item) => (
              <li key={item.productId || item._id || item.id} className="flex justify-between mb-2">
                <span>{item.name} x {item.qty}</span>
                <span>${item.price * item.qty}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="flex justify-between font-bold text-lg mt-4">
          <span>Total:</span>
          <span className="text-pink-600">${totalPrice}</span>
        </div>
      </div>
    </div>
  );
};

export default Checkout; 