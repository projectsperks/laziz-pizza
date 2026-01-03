require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.render('home', {
    title: 'Laziz Pizza - The Most Amazing Pizzas at Awesome Prices',
    tagline: 'The most amazing pizzas at awesome prices!'
  });
});

app.get('/about', (req, res) => {
  res.render('about', {
    title: 'About Us - Laziz Pizza'
  });
});

app.get('/menu', async (req, res) => {
  try {
    const MenuItem = require('./models/MenuItem');
    const menuItems = await MenuItem.find({});
    const categorizedMenu = {
      Veg: menuItems.filter(item => item.category === 'Veg'),
      'Non-Veg': menuItems.filter(item => item.category === 'Non-Veg'),
      Combos: menuItems.filter(item => item.category === 'Combos'),
      Sides: menuItems.filter(item => item.category === 'Sides')
    };
    res.render('menu', {
      title: 'Menu - Laziz Pizza',
      menu: categorizedMenu
    });
  } catch (error) {
    console.error('Error fetching menu:', error);
    res.status(500).send('Server Error');
  }
});

app.get('/contact', (req, res) => {
  res.render('contact', {
    title: 'Contact Us - Laziz Pizza'
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
