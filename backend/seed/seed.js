import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import Review from '../models/Review.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/perfume_shop';

const sampleProducts = [
  {
    name: 'Azure Mist',
    description: 'A fresh aquatic fragrance with notes of sea breeze, bergamot, and cedarwood. Perfect for daytime wear.',
    price: 79.99,
    images: [
      'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=1280&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611930021850-223b33009401?q=80&w=1280&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1612815154858-60aa4c8aeeaa?q=80&w=1280&auto=format&fit=crop'
    ],
    sizes: ['30ml', '50ml', '100ml']
  },
  {
    name: 'Velvet Noir',
    description: 'A warm and sensual scent with black vanilla, amber, and sandalwood. Ideal for evenings.',
    price: 99.00,
    images: [
      'https://images.unsplash.com/photo-1615420127215-9a5c0e67d3d9?q=80&w=1280&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1563170351-be82bc888aa4?q=80&w=1280&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1280&auto=format&fit=crop'
    ],
    sizes: ['50ml', '75ml', '100ml']
  },
  {
    name: 'Citrus Bloom',
    description: 'A zesty bouquet of lemon, neroli, and jasmine with a bright, uplifting finish.',
    price: 65.50,
    images: [
      'https://images.unsplash.com/photo-1618044733300-9472054094f1?q=80&w=1280&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1280&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1571781923300-2c0c9d4b8f9e?q=80&w=1280&auto=format&fit=crop'
    ],
    sizes: ['30ml', '50ml']
  },
  {
    name: 'Rose Éclat',
    description: 'A modern rose enhanced with pink pepper, peony, and musk, striking a balance between fresh and romantic.',
    price: 88.25,
    images: [
      'https://images.unsplash.com/photo-1520975922523-60e8c1a1df3d?q=80&w=1280&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=1280&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1605979259445-1602043614d1?q=80&w=1280&auto=format&fit=crop'
    ],
    sizes: ['30ml', '50ml', '100ml']
  },
  {
    name: 'Cedar Trail',
    description: 'Earthy and grounded with cedar, vetiver, and smoky incense. A unisex classic with character.',
    price: 110.00,
    images: [
      'https://images.unsplash.com/photo-1585386959984-a4155223168f?q=80&w=1280&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523292562811-8fa7962a78c8?q=80&w=1280&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1280&auto=format&fit=crop'
    ],
    sizes: ['50ml', '100ml']
  }
];

const run = async () => {
  try {
    await mongoose.connect(MONGO_URI, {});
    console.log('Seeding database...');
    await Review.deleteMany({});
    await Product.deleteMany({});
    const inserted = await Product.insertMany(sampleProducts);
    // Add a couple of starter reviews per product
    for (const p of inserted) {
      await Review.create([
        { productId: p._id, user: 'Aisha', comment: 'Beautiful, long-lasting fragrance!', rating: 5 },
        { productId: p._id, user: 'Rohit', comment: 'Great projection and sillage.', rating: 4 }
      ]);
    }
    console.log('Seed complete.');
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

run();
