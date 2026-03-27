import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Product from './models/Product.js';
import Order from './models/Order.js';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to DB for seeding');

    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();

    // Create Admin User
    const adminUser = await User.create({
      name: 'Super Admin',
      email: 'admin@salesnest.com',
      password: 'password123',
      role: 'Admin',
    });

    console.log('Admin User created:', adminUser.email, 'password123');

    // Create some products
    const sampleProducts = [
      { name: 'Ergonomic Chair', category: 'Furniture', price: 150, stock: 40 },
      { name: 'Wireless Mouse', category: 'Electronics', price: 25, stock: 120 },
      { name: 'Mechanical Keyboard', category: 'Electronics', price: 80, stock: 65 },
      { name: 'Coffee Mug', category: 'Accessories', price: 15, stock: 200 },
      { name: 'Monitor Stand', category: 'Accessories', price: 35, stock: 50 },
    ];

    const products = await Product.insertMany(sampleProducts);
    console.log('Products seeded');

    // Create some orders
    const sampleOrders = [
      {
        user: adminUser._id,
        products: [{ product: products[0]._id, quantity: 2, price: 150 }],
        totalAmount: 300,
        status: 'Completed',
      },
      {
        user: adminUser._id,
        products: [{ product: products[1]._id, quantity: 1, price: 25 }],
        totalAmount: 25,
        status: 'Pending',
      },
      {
        user: adminUser._id,
        products: [{ product: products[0]._id, quantity: 1, price: 150 }, { product: products[1]._id, quantity: 2, price: 25 }],
        totalAmount: 200,
        status: 'Completed',
      }
    ];

    await Order.insertMany(sampleOrders);
    console.log('Orders seeded');

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
