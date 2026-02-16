const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

// Models
const User = require('./models/User');
const Category = require('./models/Category');
const Product = require('./models/Product');

// Sample categories
const categories = [
  {
    name: 'Electronics',
    description: 'Latest electronic gadgets and devices',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80',
    order: 1
  },
  {
    name: 'Fashion',
    description: 'Trendy clothing and accessories',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80',
    order: 2
  },
  {
    name: 'Home & Living',
    description: 'Furniture and home decor',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80',
    order: 3
  },
  {
    name: 'Beauty',
    description: 'Skincare and makeup products',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80',
    order: 4
  },
  {
    name: 'Sports',
    description: 'Sports equipment and accessories',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&q=80',
    order: 5
  }
];

// Sample products
const products = [
  {
    title: 'Wireless Bluetooth Headphones',
    description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio quality. Perfect for music lovers and professionals alike.',
    price: 2499,
    stock: 50,
    category: 'Electronics',
    brand: 'AudioTech',
    images: [{ url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80' }],
    isFeatured: true,
    rating: { average: 4.5, count: 128 }
  },
  {
    title: 'Smart Watch Series 5',
    description: 'Advanced smartwatch with health monitoring, GPS tracking, and seamless smartphone integration. Stay connected and healthy.',
    price: 5999,
    stock: 30,
    category: 'Electronics',
    brand: 'TechWear',
    images: [{ url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80' }],
    isFeatured: true,
    rating: { average: 4.2, count: 89 }
  },
  {
    title: 'Premium Leather Wallet',
    description: 'Genuine leather wallet with RFID protection. Classic design with multiple card slots and coin pocket.',
    price: 1899,
    stock: 100,
    category: 'Fashion',
    brand: 'LeatherCraft',
    images: [{ url: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80' }],
    isFeatured: false,
    rating: { average: 4.7, count: 34 }
  },
  {
    title: 'Ceramic Coffee Mug Set',
    description: 'Set of 4 handcrafted ceramic mugs with unique designs. Microwave and dishwasher safe.',
    price: 1299,
    stock: 75,
    category: 'Home & Living',
    brand: 'HomeStyle',
    images: [{ url: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=80' }],
    isFeatured: true,
    rating: { average: 4.4, count: 67 }
  },
  {
    title: 'Yoga Mat Premium',
    description: 'Non-slip yoga mat with extra cushioning for comfortable practice. Eco-friendly materials.',
    price: 2499,
    stock: 60,
    category: 'Sports',
    brand: 'FitLife',
    images: [{ url: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&q=80' }],
    isFeatured: false,
    rating: { average: 4.6, count: 89 }
  },
  {
    title: 'Organic Face Serum',
    description: 'Vitamin C face serum with hyaluronic acid. Brightens skin and reduces fine lines.',
    price: 3299,
    stock: 80,
    category: 'Beauty',
    brand: 'Glow Naturals',
    images: [{ url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80' }],
    isFeatured: true,
    rating: { average: 4.8, count: 156 }
  },
  {
    title: 'Portable Bluetooth Speaker',
    description: 'Waterproof portable speaker with 360-degree sound. 20-hour battery life.',
    price: 1499,
    stock: 45,
    category: 'Electronics',
    brand: 'SoundWave',
    images: [{ url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80' }],
    isFeatured: false,
    rating: { average: 4.0, count: 56 }
  },
  {
    title: 'Running Shoes Pro',
    description: 'Lightweight running shoes with advanced cushioning. Perfect for marathon runners.',
    price: 4599,
    stock: 35,
    category: 'Sports',
    brand: 'SprintMax',
    images: [{ url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80' }],
    isFeatured: true,
    rating: { average: 4.3, count: 112 }
  }
];

async function seed() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing data');

    // Create seller user
    const hashedPassword = await bcrypt.hash('seller123', 10);
    const seller = await User.create({
      name: 'Demo Seller',
      email: 'seller@demo.com',
      password: hashedPassword,
      role: 'seller',
      isActive: true
    });
    console.log('Created seller user: seller@demo.com / seller123');

    // Create categories one by one to trigger pre-save hook
    const createdCategories = [];
    for (const cat of categories) {
      const created = await Category.create(cat);
      createdCategories.push(created);
    }
    console.log(`Created ${createdCategories.length} categories`);

    // Create products
    const categoryMap = {};
    createdCategories.forEach(cat => {
      categoryMap[cat.name] = cat._id;
    });

    const productsWithSeller = products.map(product => ({
      ...product,
      category: categoryMap[product.category],
      seller: seller._id
    }));

    await Product.insertMany(productsWithSeller);
    console.log(`Created ${productsWithSeller.length} products`);

    console.log('\n✅ Seed completed successfully!');
    console.log('Seller login: seller@demo.com / seller123');
    
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

seed();
