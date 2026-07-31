const mongoose = require('mongoose');
const slugify = require('slugify');

const sizeStockSchema = new mongoose.Schema(
  {
    size: { type: Number, required: true }, // e.g. 3.5, 4.5, 10.5
    stock: { type: Number, default: 0, min: 0 },
  },
  { _id: false }
);

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true, maxlength: 1000 },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Product name is required'], trim: true },
    slug: { type: String, unique: true },
    description: { type: String, default: '', trim: true },
    brand: { type: String, default: 'Nike', trim: true },
    style: {
      type: String,
      required: true,
      enum: [
        'Running',
        'Casual',
        'Street',
        'Football',
        'Jordan',
        'LifeStyle',
        'BasketBall',
        'Training and Gym',
        'Walking',
        'BaseBall',
        'Golf',
        'Boots',
        'Sandals and slider',
        'Lacrosse',
        'All',
      ],
    },
    category: { type: String, enum: ['Men', 'Women', 'Kids', 'Unisex'], default: 'Unisex' },
    price: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, min: 0 },
    imgurl: { type: String, required: true },
    images: [{ type: String }],
    colors: [{ type: String }],
    sizes: [sizeStockSchema],
    totalStock: { type: Number, default: 0, min: 0 },
    sku: { type: String, unique: true, sparse: true },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    reviews: [reviewSchema],
    tags: [{ type: String }],
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', description: 'text', style: 'text', brand: 'text' });

// Auto-generate a unique slug from the product name before saving
productSchema.pre('save', function (next) {
  if (this.isModified('name') || !this.slug) {
    this.slug = `${slugify(this.name || 'product', { lower: true, strict: true })}-${this._id
      .toString()
      .slice(-6)}`;
  }

  // Keep totalStock in sync with the per-size stock breakdown
  if (this.sizes && this.sizes.length > 0) {
    this.totalStock = this.sizes.reduce((sum, s) => sum + (s.stock || 0), 0);
  }

  next();
});

module.exports = mongoose.model('Product', productSchema);
