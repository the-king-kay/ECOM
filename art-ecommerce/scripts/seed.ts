import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../src/models/User';
import Artwork from '../src/models/Artwork';

dotenv.config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);

    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Artwork.deleteMany({});

    console.log('Seeding new data...');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const users = await User.create([
      { name: 'Admin User', email: 'admin@example.com', password: hashedPassword, role: 'admin' },
      { name: 'Artist User', email: 'artist@example.com', password: hashedPassword, role: 'artist' },
      { name: 'Buyer User', email: 'buyer@example.com', password: hashedPassword, role: 'buyer' },
    ]);

    const adminUser = users[0];
    const artistUser = users[1];

    const artworks = await Artwork.create([
      { artistId: artistUser._id, title: 'Serenity', description: 'A calming landscape painting.', category: 'Painting', price: 450, stock: 1, images: ['https://via.placeholder.com/400x300'], status: 'active' },
      { artistId: artistUser._id, title: 'Metropolis', description: 'A bustling city scene.', category: 'Painting', price: 780, stock: 1, images: ['https://via.placeholder.com/400x300'], status: 'active' },
      { artistId: artistUser._id, title: 'The Thinker', description: 'A bronze sculpture.', category: 'Sculpture', price: 1200, stock: 1, images: ['https://via.placeholder.com/400x300'], status: 'hidden' },
    ]);

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    mongoose.disconnect();
  }
};

seedDatabase();
