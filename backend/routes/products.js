import express from 'express';
import Product from '../models/Product.js';
import Review from '../models/Review.js';

const router = express.Router();

// Get all products with optional filters: ?type=new|bestsellers & ?collection=Name
router.get('/', async (req, res) => {
  try {
    const { type, collection } = req.query;
    const filter = {};
    if (type === 'new') filter.isNew = true;
    if (type === 'bestsellers') filter.isBestseller = true;
    if (collection) filter.collection = collection;

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Get single product + reviews
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    const reviews = await Review.find({ productId: product._id }).sort({ createdAt: -1 });
    res.json({ product, reviews });
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// Add review
router.post('/:id/review', async (req, res) => {
  try {
    const { user, comment, rating } = req.body;
    if (!user || !comment || !rating) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    const review = new Review({ productId: product._id, user, comment, rating });
    await review.save();
    res.status(201).json(review);
  } catch (e) {
    res.status(500).json({ error: 'Failed to add review' });
  }
});

export default router;
