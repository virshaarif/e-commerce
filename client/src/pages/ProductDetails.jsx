import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`http://localhost:5000/api/products/${id}`, {
          headers: { 'x-admin-token': localStorage.getItem('admin-token') || '' }
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to fetch product");
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="flex flex-col min-h-screen bg-gradient-to-br from-pink-50 via-fuchsia-50 to-white"><div className="flex-1 flex items-center justify-center text-2xl">Loading...</div></div>;
  if (error || !product) return <div className="flex flex-col min-h-screen bg-gradient-to-br from-pink-50 via-fuchsia-50 to-white"><div className="flex-1 flex items-center justify-center text-2xl">{error || 'Product not found!'}</div></div>;

  const handleAddToCart = () => {
    addToCart(product);
    alert('Product added to cart!');
    navigate('/checkout');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-pink-50 via-fuchsia-50 to-white">
      <main className="flex-1 flex flex-col items-center justify-center w-[90vw] min-h-[90vh] max-w-5xl mx-auto py-12 px-4">
        <div className="flex flex-col md:flex-row gap-12 w-full items-center md:items-start">
          <img
            src={product.image}
            alt={product.name}
            className="w-full md:w-1/2 h-80 object-cover rounded-2xl shadow-lg border-4 border-pink-100"
          />
          <div className="md:w-1/2 flex flex-col gap-4">
            <h1 className="text-3xl md:text-4xl font-bold mb-2 text-pink-600">{product.name}</h1>
            <p className="text-pink-600 text-xl font-semibold">${product.price}</p>
            <p className="mt-4 text-gray-700">{product.description}</p>
            <button
              className="mt-6 bg-pink-600 text-white px-6 py-2 rounded shadow hover:bg-pink-700 transition w-fit"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
