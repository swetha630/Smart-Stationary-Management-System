require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Transaction = require('./models/Transaction');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await User.deleteMany({});
    await Transaction.deleteMany({});

    const password = await bcrypt.hash('password123', 10);
    const user = await User.create({
      name: 'Demo User',
      email: 'demo@spendwise.app',
      password,
    });

    const today = new Date();
    const transactions = [
      { userId: user._id, title: 'Salary', amount: 5200, type: 'income', category: 'Salary', date: new Date(today.getFullYear(), today.getMonth(), 1) },
      { userId: user._id, title: 'Freelance Project', amount: 680, type: 'income', category: 'Freelance', date: new Date(today.getFullYear(), today.getMonth(), 5) },
      { userId: user._id, title: 'Rent', amount: 1500, type: 'expense', category: 'Housing', date: new Date(today.getFullYear(), today.getMonth(), 2) },
      { userId: user._id, title: 'Groceries', amount: 230, type: 'expense', category: 'Food', date: new Date(today.getFullYear(), today.getMonth(), 4) },
      { userId: user._id, title: 'Cloud Hosting', amount: 90, type: 'expense', category: 'Utilities', date: new Date(today.getFullYear(), today.getMonth(), 8) },
      { userId: user._id, title: 'Coffee', amount: 18, type: 'expense', category: 'Food', date: new Date(today.getFullYear(), today.getMonth(), 9) },
    ];

    await Transaction.insertMany(transactions);
    console.log('Seed data created');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seed();
