import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import Product from './models/Product.js';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    await User.deleteMany({});
    await Product.deleteMany({});

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@fruitstore.com',
      password: 'admin123',
      role: 'admin'
    });

    const customer = await User.create({
      name: 'John Doe',
      email: 'customer@example.com',
      password: 'customer123',
      role: 'customer'
    });

    const products = await Product.insertMany([
      {
        name: 'Apple',
        description: 'Fresh red apples',
        price: 2.99,
        stock: 50,
        image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop',
        isAvailable: true
      },
      {
        name: 'Banana',
        description: 'Sweet yellow bananas',
        price: 1.99,
        stock: 75,
        image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop',
        isAvailable: true
      },
      {
        name: 'Orange',
        description: 'Juicy oranges',
        price: 3.49,
        stock: 40,
        image: 'https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=400&h=400&fit=crop',
        isAvailable: true
      },
      {
        name: 'Strawberry',
        description: 'Fresh strawberries',
        price: 4.99,
        stock: 30,
        image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop',
        isAvailable: true
      },
      {
        name: 'Grapes',
        description: 'Sweet green grapes',
        price: 5.99,
        stock: 25,
        image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&h=400&fit=crop',
        isAvailable: true
      },
      {
        name: 'Mango',
        description: 'Sweet and juicy tropical mangoes',
        price: 4.49,
        stock: 35,
        image: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?cs=srgb&dl=pexels-pixabay-143133.jpg&fm=jpg&w=400&h=400&fit=crop',
        isAvailable: true
      },
      {
        name: 'Pineapple',
        description: 'Fresh tropical pineapple',
        price: 6.99,
        stock: 20,
        image: 'https://images.unsplash.com/photo-1589820296156-2454bb8a6ad1?w=400&h=400&fit=crop',
        isAvailable: true
      },
      {
        name: 'Watermelon',
        description: 'Sweet and refreshing watermelon',
        price: 7.99,
        stock: 15,
        image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=400&fit=crop',
        isAvailable: true
      },
      {
        name: 'Blueberries',
        description: 'Fresh organic blueberries',
        price: 5.49,
        stock: 45,
        image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=400&h=400&fit=crop',
        isAvailable: true
      },
      {
        name: 'Kiwi',
        description: 'Tart and sweet kiwi fruit',
        price: 3.99,
        stock: 38,
        image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=400&h=400&fit=crop',
        isAvailable: true
      },
      {
        name: 'Peach',
        description: 'Juicy and fragrant peaches',
        price: 4.29,
        stock: 42,
        image: 'https://images.pexels.com/photos/1300975/pexels-photo-1300975.jpeg?cs=srgb&dl=pexels-pixabay-1300975.jpg&fm=jpg&w=400&h=400&fit=crop',
        isAvailable: true
      },
      {
        name: 'Cherry',
        description: 'Sweet red cherries',
        price: 6.49,
        stock: 28,
        image: 'https://images.pexels.com/photos/1300976/pexels-photo-1300976.jpeg?cs=srgb&dl=pexels-pixabay-1300976.jpg&fm=jpg&w=400&h=400&fit=crop',
        isAvailable: true
      },
      {
        name: 'Pomegranate',
        description: 'Ruby red pomegranate seeds',
        price: 5.99,
        stock: 22,
        image: 'https://images.pexels.com/photos/1300977/pexels-photo-1300977.jpeg?cs=srgb&dl=pexels-pixabay-1300977.jpg&fm=jpg&w=400&h=400&fit=crop',
        isAvailable: true
      }
    ]);

    console.log('Seed data created:');
    console.log(`Admin: ${admin.email} / admin123`);
    console.log(`Customer: ${customer.email} / customer123`);
    console.log(`Products: ${products.length} created`);

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();

