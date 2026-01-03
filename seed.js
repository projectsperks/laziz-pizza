require('dotenv').config();
const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');

const menuData = [
  {
    name: 'Margherita Pizza',
    description: 'Classic cheese pizza with fresh tomato sauce and mozzarella',
    price: 199,
    category: 'Veg',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop'
  },
  {
    name: 'Veggie Delight',
    description: 'Loaded with bell peppers, onions, mushrooms and olives',
    price: 249,
    category: 'Veg',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop'
  },
  {
    name: 'Paneer Tikka Pizza',
    description: 'Spicy paneer tikka with capsicum and onions',
    price: 299,
    category: 'Veg',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop'
  },
  {
    name: 'Chicken Supreme',
    description: 'Grilled chicken with veggies and special sauce',
    price: 349,
    category: 'Non-Veg',
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&h=300&fit=crop'
  },
  {
    name: 'Pepperoni Pizza',
    description: 'Classic pepperoni with extra cheese',
    price: 399,
    category: 'Non-Veg',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop'
  },
  {
    name: 'Family Combo',
    description: '2 Large Pizzas + 2 Sides + 1L Coke',
    price: 699,
    category: 'Combos',
    image: 'https://images.unsplash.com/photo-1571066811602-716837d681de?w=400&h=300&fit=crop'
  },
  {
    name: 'Garlic Bread',
    description: 'Freshly baked garlic bread with herbs',
    price: 99,
    category: 'Sides',
    image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=400&h=300&fit=crop'
  },
  {
    name: 'Coke (500ml)',
    description: 'Refreshing Coca-Cola',
    price: 49,
    category: 'Sides',
    image: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=400&h=300&fit=crop'
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await MenuItem.deleteMany({});
    console.log('Cleared existing menu items');

    await MenuItem.insertMany(menuData);
    console.log('Seeded menu items successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
