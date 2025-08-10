import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch("http://localhost:5000/api/products", {
          headers: { 'x-admin-token': localStorage.getItem('admin-token') || '' }
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to fetch products");
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-pink-50 via-fuchsia-50 to-white">
      <main className="flex-1 flex flex-col items-center justify-center w-[90vw] min-h-[90vh] max-w-7xl mx-auto py-12 px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 text-pink-600 text-center">All Products</h1>
        {loading ? (
          <div className="text-center text-gray-500">Loading products...</div>
        ) : error ? (
          <div className="text-center text-red-500">{error}</div>
        ) : (
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {products.map((product) => (
              <Link
                to={`/product/${product._id}`}
                key={product._id}
                className="bg-white border border-pink-100 rounded-2xl p-5 shadow-lg flex flex-col items-center hover:scale-105 transition-transform"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-40 w-full object-cover rounded mb-2"
                />
                <h3 className="mt-2 font-medium text-lg text-center">{product.name}</h3>
                <p className="text-pink-600 font-semibold">${product.price}</p>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
