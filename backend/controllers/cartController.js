const asyncHandler = require('express-async-handler');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Helper to fetch (or lazily create) the cart for the logged-in user
const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }
  return cart;
};

// @desc    Get the logged-in user's cart
// @route   GET /api/cart
// @access  Private
const getCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  res.status(200).json({ success: true, cart });
});

// @desc    Add an item to the cart (or bump quantity if it already exists with the same size)
// @route   POST /api/cart/add
// @access  Private
const addItemToCart = asyncHandler(async (req, res) => {
  const { productId, size, quantity = 1 } = req.body;

  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const cart = await getOrCreateCart(req.user._id);

  const existingItemIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId && item.size === size
  );

  if (existingItemIndex > -1) {
    cart.items[existingItemIndex].quantity += Number(quantity);
  } else {
    cart.items.push({
      product: product._id,
      name: product.name,
      imgurl: product.imgurl,
      price: product.discountPrice || product.price,
      size,
      quantity: Number(quantity),
    });
  }

  await cart.save();
  res.status(200).json({ success: true, message: 'Item added to cart', cart });
});

// @desc    Update quantity of a cart item
// @route   PUT /api/cart/update
// @access  Private
const updateCartItem = asyncHandler(async (req, res) => {
  const { itemId, quantity } = req.body;
  const cart = await getOrCreateCart(req.user._id);

  const item = cart.items.id(itemId);
  if (!item) {
    res.status(404);
    throw new Error('Cart item not found');
  }

  if (quantity <= 0) {
    item.deleteOne();
  } else {
    item.quantity = quantity;
  }

  await cart.save();
  res.status(200).json({ success: true, cart });
});

// @desc    Remove an item from the cart
// @route   DELETE /api/cart/remove/:itemId
// @access  Private
const removeCartItem = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  cart.items = cart.items.filter((item) => item._id.toString() !== req.params.itemId);
  await cart.save();
  res.status(200).json({ success: true, cart });
});

// @desc    Clear the entire cart
// @route   DELETE /api/cart/clear
// @access  Private
const clearCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  cart.items = [];
  cart.coupon = undefined;
  await cart.save();
  res.status(200).json({ success: true, message: 'Cart cleared', cart });
});

module.exports = { getCart, addItemToCart, updateCartItem, removeCartItem, clearCart };
