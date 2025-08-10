import mongoose from 'mongoose';
import Product from '../models/Product.js';
import dotenv from 'dotenv';

dotenv.config();

const products = [
  {
    name: 'Velvet Matte Lipstick',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=200&q=80',
    description: 'Smooth matte finish, available in 12 shades.',
    category: 'Lipstick',
    stock: 50,
  },
  {
    name: 'Hydrating Foundation',
    price: 25.5,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=200&q=80',
    description: 'Long-lasting with SPF 15.',
    category: 'Foundation',
    stock: 30,
  },
  {
    name: 'Glow Highlighter Palette',
    price: 18.0,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    description: 'For that perfect glow.',
    category: 'Highlighter',
    stock: 20,
  },
  {
    name: 'Rose Gold Eyeshadow',
    price: 12.75,
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=200&q=80',
    description: 'Shimmer & matte combo palette.',
    category: 'Eyeshadow',
    stock: 40,
  },
  {
    name: 'Classic Black Mascara',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=200&q=80',
    description: 'Volumizing, smudge-proof formula.',
    category: 'Mascara',
    stock: 25,
  },
];

async function importProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce');
    await Product.deleteMany({}); // Optional: clear existing products
    await Product.insertMany(products);
    console.log('Products imported successfully!');
    process.exit();
  } catch (err) {
    console.error('Error importing products:', err);
    process.exit(1);
  }
}

importProducts(); 