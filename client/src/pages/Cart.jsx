import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cartItems, removeFromCart, increaseQty, decreaseQty } = useCart();

  // Calculate total price
  const getTotalPrice = () =>
    cartItems.reduce((total, item) => total + item.price * item.qty, 0);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-pink-50 via-fuchsia-50 to-white">
      <main className="flex-1 flex flex-col items-center justify-center w-[90vw] min-h-[90vh] max-w-3xl mx-auto py-12 px-4">
        <h2 className="text-3xl font-bold mb-6 text-pink-600 text-center">Your Cart</h2>
        <div className="w-full bg-white rounded-lg shadow-lg p-6">
          {cartItems.length === 0 ? (
            <div className="text-center text-gray-500">Your cart is empty.</div>
          ) : (
            <div>
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between border-b py-4">
                  <div className="flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded border-2 border-pink-100" />
                    <div>
                      <div className="font-semibold">{item.name}</div>
                      <div className="text-pink-500 font-bold">${item.price}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      className="px-2 py-1 bg-pink-100 rounded hover:bg-pink-200"
                      onClick={() => decreaseQty(item.id)}
                      disabled={item.qty === 1}
                    >
                      -
                    </button>
                    <span className="px-2">{item.qty}</span>
                    <button
                      className="px-2 py-1 bg-pink-100 rounded hover:bg-pink-200"
                      onClick={() => increaseQty(item.id)}
                    >
                      +
                    </button>
                    <button
                      className="ml-4 text-red-500 hover:underline"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
              <div className="flex justify-between items-center mt-6">
                <div className="text-lg font-bold">Total:</div>
                <div className="text-xl text-pink-600 font-bold">${getTotalPrice()}</div>
              </div>
              <div className="flex justify-end mt-6">
                <Link to="/checkout">
                  <button className="bg-pink-500 text-white px-6 py-2 rounded shadow hover:bg-pink-600 transition">Proceed to Checkout</button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Cart; 