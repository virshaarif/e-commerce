import React, { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api';

const initialProduct = {
  name: '',
  price: '',
  image: '',
  description: '',
  category: '',
  stock: '',
};

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('orders');
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState(initialProduct);
  const [productLoading, setProductLoading] = useState(false);
  const [productError, setProductError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('admin-token');
        // Orders
        const ordersRes = await fetch(`${API}/orders/admin/orders`, {
          headers: { 'x-admin-token': token }
        });
        const ordersData = await ordersRes.json();
        if (!ordersRes.ok) throw new Error(ordersData.message || 'Failed to fetch orders');
        setOrders(ordersData);
        // Contacts
        const contactsRes = await fetch(`${API}/contact/admin`, {
          headers: { 'x-admin-token': token }
        });
        const contactsData = await contactsRes.json();
        if (!contactsRes.ok) throw new Error(contactsData.message || 'Failed to fetch contacts');
        setContacts(contactsData);
        // Products
        const productsRes = await fetch(`${API}/products`, {
          headers: { 'x-admin-token': token }
        });
        const productsData = await productsRes.json();
        if (!productsRes.ok) throw new Error(productsData.message || 'Failed to fetch products');
        setProducts(productsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Auto-fill product form if search matches exactly one product
  useEffect(() => {
    if (tab === 'products') {
      if (search.trim() && filteredProducts.length === 1) {
        const product = filteredProducts[0];
        setEditingProduct(product);
        setProductForm({
          name: product.name || '',
          price: product.price || '',
          image: product.image || '',
          description: product.description || '',
          category: product.category || '',
          stock: product.stock || '',
        });
      } else if (!search.trim() || filteredProducts.length !== 1) {
        setEditingProduct(null);
        setProductForm(initialProduct);
      }
    }
  }, [search, tab, products]);

  // --- Product CRUD ---
  const handleProductChange = e => {
    setProductForm({ ...productForm, [e.target.name]: e.target.value });
  };

  const handleProductSubmit = async e => {
    e.preventDefault();
    setProductLoading(true);
    setProductError('');
    const token = localStorage.getItem('admin-token');
    try {
      let res, data;
      if (editingProduct) {
        // Update
        res = await fetch(`${API}/products/${editingProduct._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
          body: JSON.stringify(productForm)
        });
        data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to update product');
        setProducts(products.map(p => p._id === editingProduct._id ? data : p));
        setEditingProduct(null);
      } else {
        // Create
        res = await fetch(`${API}/products`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
          body: JSON.stringify(productForm)
        });
        data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to add product');
        setProducts([data, ...products]);
      }
      setProductForm(initialProduct);
    } catch (err) {
      setProductError(err.message);
    } finally {
      setProductLoading(false);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name || '',
      price: product.price || '',
      image: product.image || '',
      description: product.description || '',
      category: product.category || '',
      stock: product.stock || '',
    });
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    setProductLoading(true);
    setProductError('');
    const token = localStorage.getItem('admin-token');
    try {
      const res = await fetch(`${API}/products/${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-token': token }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to delete product');
      setProducts(products.filter(p => p._id !== id));
    } catch (err) {
      setProductError(err.message);
    } finally {
      setProductLoading(false);
    }
  };

  const filteredOrders = orders.filter(order =>
    order.userName?.toLowerCase().includes(search.toLowerCase()) ||
    order.email?.toLowerCase().includes(search.toLowerCase())
  );
  const filteredContacts = contacts.filter(contact =>
    contact.name?.toLowerCase().includes(search.toLowerCase()) ||
    contact.email?.toLowerCase().includes(search.toLowerCase())
  );
  const filteredProducts = products.filter(product =>
    product.name?.toLowerCase().includes(search.toLowerCase()) ||
    product.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-pink-50 via-fuchsia-50 to-white">
      <main className="flex-1 flex flex-col items-center justify-center w-[90vw] min-h-[90vh] max-w-5xl mx-auto py-12 px-4">
        <h2 className="text-2xl font-bold mb-6 text-pink-600 text-center">Admin Dashboard</h2>
        <div className="mb-4 flex justify-between items-center w-full max-w-3xl mx-auto">
          <div className="flex gap-2">
            <button onClick={() => setTab('orders')} className={`px-4 py-2 rounded font-semibold ${tab === 'orders' ? 'bg-pink-500 text-white' : 'bg-pink-100 text-pink-600'}`}>Orders</button>
            <button onClick={() => setTab('contacts')} className={`px-4 py-2 rounded font-semibold ${tab === 'contacts' ? 'bg-pink-500 text-white' : 'bg-pink-100 text-pink-600'}`}>Contact Messages</button>
            <button onClick={() => setTab('products')} className={`px-4 py-2 rounded font-semibold ${tab === 'products' ? 'bg-pink-500 text-white' : 'bg-pink-100 text-pink-600'}`}>Products</button>
          </div>
          <input
            type="text"
            placeholder={tab === 'orders' ? 'Search by name or email...' : tab === 'contacts' ? 'Search by name or email...' : 'Search by product name or category...'}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-pink-200 w-72"
          />
        </div>
        <div className="overflow-x-auto w-full max-w-3xl mx-auto">
          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading...</div>
          ) : error ? (
            <div className="text-center py-8 text-red-500">{error}</div>
          ) : tab === 'orders' ? (
            <table className="min-w-full bg-pink-50 rounded-lg">
              <thead>
                <tr>
                  <th className="py-2 px-4 text-left">Name</th>
                  <th className="py-2 px-4 text-left">Email</th>
                  <th className="py-2 px-4 text-left">Total Price</th>
                  <th className="py-2 px-4 text-left">Status</th>
                  <th className="py-2 px-4 text-left">Created</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-4 text-gray-500">No orders found.</td>
                  </tr>
                ) : (
                  filteredOrders.map(order => (
                    <tr key={order._id} className="border-t">
                      <td className="py-2 px-4">{order.userName}</td>
                      <td className="py-2 px-4">{order.email}</td>
                      <td className="py-2 px-4">${order.totalAmount}</td>
                      <td className="py-2 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${order.status === 'shipped' ? 'bg-green-200 text-green-700' : 'bg-yellow-200 text-yellow-700'}`}>{order.status || 'pending'}</span>
                      </td>
                      <td className="py-2 px-4">{new Date(order.createdAt).toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          ) : tab === 'contacts' ? (
            <table className="min-w-full bg-pink-50 rounded-lg">
              <thead>
                <tr>
                  <th className="py-2 px-4 text-left">Name</th>
                  <th className="py-2 px-4 text-left">Email</th>
                  <th className="py-2 px-4 text-left">Message</th>
                  <th className="py-2 px-4 text-left">Created</th>
                </tr>
              </thead>
              <tbody>
                {filteredContacts.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center py-4 text-gray-500">No messages found.</td>
                  </tr>
                ) : (
                  filteredContacts.map(contact => (
                    <tr key={contact._id} className="border-t">
                      <td className="py-2 px-4">{contact.name}</td>
                      <td className="py-2 px-4">{contact.email}</td>
                      <td className="py-2 px-4 max-w-xs truncate" title={contact.message}>{contact.message}</td>
                      <td className="py-2 px-4">{new Date(contact.createdAt).toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          ) : (
            <div>
              <form onSubmit={handleProductSubmit} className="bg-white rounded-lg shadow p-4 mb-6 flex flex-col gap-3">
                <h3 className="text-lg font-bold text-pink-600 mb-2">{editingProduct ? 'Edit Product' : 'Add Product'}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input name="name" value={productForm.name} onChange={handleProductChange} placeholder="Name" required className="px-3 py-2 border rounded" />
                  <input name="price" value={productForm.price} onChange={handleProductChange} placeholder="Price" type="number" min="0" step="0.01" required className="px-3 py-2 border rounded" />
                  <input name="image" value={productForm.image} onChange={handleProductChange} placeholder="Image URL" className="px-3 py-2 border rounded" />
                  <input name="category" value={productForm.category} onChange={handleProductChange} placeholder="Category" className="px-3 py-2 border rounded" />
                  <input name="stock" value={productForm.stock} onChange={handleProductChange} placeholder="Stock" type="number" min="0" className="px-3 py-2 border rounded" />
                </div>
                <textarea name="description" value={productForm.description} onChange={handleProductChange} placeholder="Description" className="px-3 py-2 border rounded" />
                <div className="flex gap-2 mt-2">
                  <button type="submit" className="bg-pink-500 text-white px-4 py-2 rounded shadow hover:bg-pink-600 transition" disabled={productLoading}>{editingProduct ? 'Update' : 'Add'}</button>
                  {editingProduct && <button type="button" className="bg-gray-200 text-gray-700 px-4 py-2 rounded shadow hover:bg-gray-300 transition" onClick={() => { setEditingProduct(null); setProductForm(initialProduct); }}>Cancel</button>}
                </div>
                {productError && <div className="text-red-500 text-sm mt-1">{productError}</div>}
              </form>
              <table className="min-w-full bg-pink-50 rounded-lg">
                <thead>
                  <tr>
                    <th className="py-2 px-4 text-left">Name</th>
                    <th className="py-2 px-4 text-left">Price</th>
                    <th className="py-2 px-4 text-left">Category</th>
                    <th className="py-2 px-4 text-left">Stock</th>
                    <th className="py-2 px-4 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center py-4 text-gray-500">No products found.</td>
                    </tr>
                  ) : (
                    filteredProducts.map(product => (
                      <tr key={product._id} className="border-t">
                        <td className="py-2 px-4">{product.name}</td>
                        <td className="py-2 px-4">${product.price}</td>
                        <td className="py-2 px-4">{product.category}</td>
                        <td className="py-2 px-4">{product.stock}</td>
                        <td className="py-2 px-4 flex gap-2">
                          <button className="text-pink-500 hover:underline" onClick={() => handleEditProduct(product)}>Edit</button>
                          <button className="text-red-500 hover:underline" onClick={() => handleDeleteProduct(product._id)}>Delete</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard; 