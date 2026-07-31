const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const validate = require('../middleware/validate');
const { productValidator, reviewValidator } = require('../validators/productValidators');
const {
  getProducts,
  getProductById,
  getStyles,
  getFeaturedProducts,
  createProductReview,
  getProductReviews,
  deleteProductReview,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

// Meta routes must come before the /:id route so they aren't shadowed
router.get('/meta/styles', getStyles);
router.get('/meta/featured', getFeaturedProducts);

router.get('/', getProducts);
router.post('/', protect, admin, productValidator, validate, createProduct);

router.get('/:id', getProductById);
router.put('/:id', protect, admin, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

router.get('/:id/reviews', getProductReviews);
router.post('/:id/reviews', protect, reviewValidator, validate, createProductReview);
router.delete('/:id/reviews/:reviewId', protect, deleteProductReview);

module.exports = router;
