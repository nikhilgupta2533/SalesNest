import mongoose from 'mongoose';

const productSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      default: 0,
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// MongoDB indexing for performance improvement (per user resume)
productSchema.index({ category: 1 });
productSchema.index({ name: 'text' });
productSchema.index({ price: 1 });

const Product = mongoose.model('Product', productSchema);
export default Product;
