const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const {
  createContactMessage,
  getContactMessages,
  updateContactStatus,
  deleteContactMessage,
} = require('../controllers/contactController');

router.post('/', createContactMessage);
router.get('/', protect, admin, getContactMessages);
router.put('/:id', protect, admin, updateContactStatus);
router.delete('/:id', protect, admin, deleteContactMessage);

module.exports = router;
