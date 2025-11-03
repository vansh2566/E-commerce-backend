import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Product from './src/models/Product.js';

// Load environment variables
dotenv.config();

const sampleProducts = [
  {
    name: 'Wireless Headphones',
    description: 'Premium wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.',
    price: 99.99,
    category: 'electronics',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
  },
  {
    name: 'Smart Watch',
    description: 'Feature-rich smartwatch with fitness tracking, heart rate monitor, and notification support.',
    price: 199.99,
    category: 'electronics',
    stock: 30,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
  },
  {
    name: 'Laptop Backpack',
    description: 'Durable and spacious laptop backpack with multiple compartments and USB charging port.',
    price: 49.99,
    category: 'accessories',
    stock: 100,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
  },
  {
    name: 'Coffee Maker',
    description: 'Programmable coffee maker with built-in grinder and thermal carafe. Makes perfect coffee every time.',
    price: 129.99,
    category: 'home',
    stock: 25,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
  },
  {
    name: 'Yoga Mat',
    description: 'Eco-friendly yoga mat with excellent grip and cushioning. Includes carrying strap.',
    price: 29.99,
    category: 'fitness',
    stock: 75,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
  },
  {
    name: 'Desk Lamp',
    description: 'LED desk lamp with adjustable brightness and color temperature. Eye-friendly lighting for work and study.',
    price: 39.99,
    category: 'home',
    stock: 60,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
  },
  {
    name: 'Running Shoes',
    description: 'Lightweight running shoes with superior cushioning and breathable mesh upper.',
    price: 89.99,
    category: 'fitness',
    stock: 40,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
  },
  {
    name: 'Bluetooth Speaker',
    description: 'Portable Bluetooth speaker with 360-degree sound and waterproof design. Perfect for outdoor adventures.',
    price: 59.99,
    category: 'electronics',
    stock: 45,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
  },
];

const seedProducts = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`✅ ${products.length} products created successfully!`);

    console.log('\n📦 Sample Products:');
    products.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price}`);
    });

    console.log('\n🌐 View products at: http://localhost:3000');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

seedProducts();
