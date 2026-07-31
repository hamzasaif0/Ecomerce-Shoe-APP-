// Seeds the database with the same shoe catalog used by the frontend (src/data/carddata.js)
// and creates a default admin account.
//
// Usage:
//   npm run seed           -> imports data
//   npm run seed:destroy   -> wipes products & the seeded admin

require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Product = require('../models/Product');
const User = require('../models/User');
const rawShoeData = require('./shoeData');

const importData = async () => {
  try {
    await connectDB();

    await Product.deleteMany();

    const products = rawShoeData.map((item) => ({
      name: item.name || `Nike Shoe ${item.id}`,
      style: item.style || 'LifeStyle',
      price: item.price,
      imgurl: item.imgurl,
      images: [item.imgurl],
      description: `Performance-ready innovation, engineered for everyday wear. The Nike ${
        item.name || 'shoe'
      } elevates your look with a comfortable fit and durable build.`,
      sizes: [3.5, 4.5, 5.5, 6.5, 7.5, 8.5, 9.5, 10.5, 11.5, 12.5, 13.5, 14.5].map((size) => ({
        size,
        stock: Math.floor(Math.random() * 20) + 5,
      })),
      isFeatured: item.id % 5 === 0,
    }));

    await Product.create(products);
    console.log(`${products.length} products imported`);

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@shoeapp.com';
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (!existingAdmin) {
      await User.create({
        firstName: 'Admin',
        lastName: 'User',
        email: adminEmail,
        password: process.env.ADMIN_PASSWORD || 'Admin@12345',
        role: 'admin',
        isVerified: true,
      });
      console.log(`Admin account created: ${adminEmail}`);
    } else {
      console.log('Admin account already exists, skipping creation');
    }

    console.log('Data import complete');
    process.exit(0);
  } catch (error) {
    console.error(`Error importing data: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await User.deleteOne({ email: process.env.ADMIN_EMAIL || 'admin@shoeapp.com' });
    console.log('Data destroyed');
    process.exit(0);
  } catch (error) {
    console.error(`Error destroying data: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
