import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  images: [{ type: String, required: true }],
  sizes: [{ type: String, default: [] }],
  // New metadata fields for filtering and organization
  isNew: { type: Boolean, default: false },
  isBestseller: { type: Boolean, default: false },
  collection: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Product', ProductSchema);
