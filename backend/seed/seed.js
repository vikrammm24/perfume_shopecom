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
      '/perfumeimages/azure.jpg'
    ],
    sizes: ['30ml', '50ml', '100ml'],
    isNew: true,
    collection: 'Aquatic'
  },
  {
    name: 'Velvet Noir',
    description: 'A warm and sensual scent with black vanilla, amber, and sandalwood. Ideal for evenings.',
    price: 99.00,
    images: [
      '/perfumeimages/velvet.jpg'
    ],
    sizes: ['50ml', '75ml', '100ml'],
    isBestseller: true,
    collection: 'Oriental'
  },
  {
    name: 'Citrus Bloom',
    description: 'A zesty bouquet of lemon, neroli, and jasmine with a bright, uplifting finish.',
    price: 65.50,
    images: [
      '/perfumeimages/citrusbloom.jpeg',
      '/perfumeimages/citrus.jpeg'
    ],
    sizes: ['30ml', '50ml'],
    isNew: true,
    collection: 'Citrus'
  },
  {
    name: 'Rose Éclat',
    description: 'A modern rose enhanced with pink pepper, peony, and musk, striking a balance between fresh and romantic.',
    price: 88.25,
    images: [
      '/perfumeimages/roseeclat.jpeg'
    ],
    sizes: ['30ml', '50ml', '100ml'],
    collection: 'Floral'
  },
  {
    name: 'Cedar Trail',
    description: 'Earthy and grounded with cedar, vetiver, and smoky incense. A unisex classic with character.',
    price: 110.00,
    images: [
      '/perfumeimages/cedartrail.jpeg'
    ],
    sizes: ['50ml', '100ml'],
    isBestseller: true,
    collection: 'Woody'
  },
  // Additional products
  {
    name: 'Amber Dusk',
    description: 'Resinous amber wrapped in benzoin and tonka bean with a cozy dry-down.',
    price: 120.00,
    images: [
      '/perfumeimages/amberdusk.jpeg'
    ],
    sizes: ['50ml', '100ml'],
    isBestseller: true,
    collection: 'Amber'
  },
  {
    name: 'Green Whisper',
    description: 'A leafy green accord with fig, galbanum, and vetiver for a crisp clean aura.',
    price: 72.00,
    images: [
      '/perfumeimages/greewhisper.jpeg'
    ],
    sizes: ['30ml', '50ml'],
    isNew: true,
    collection: 'Green'
  },
  {
    name: 'Midnight Oud',
    description: 'Deep oud layered with rose and saffron—luxurious and powerful.',
    price: 185.00,
    images: [
      '/perfumeimages/midnight.jpeg'
    ],
    sizes: ['50ml', '75ml'],
    isBestseller: true,
    collection: 'Oriental'
  },
  {
    name: 'Lavender Sky',
    description: 'A soothing lavender with iris and soft musk for serenity any time of day.',
    price: 58.00,
    images: [
      '/perfumeimages/lavedarsky.jpeg'
    ],
    sizes: ['30ml', '50ml', '100ml'],
    collection: 'Aromatic'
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
