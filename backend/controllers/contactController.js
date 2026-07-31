const asyncHandler = require('express-async-handler');
const Contact = require('../models/Contact');

// @desc    Submit a contact-us message
// @route   POST /api/contact
// @access  Public
const createContactMessage = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !message) {
    res.status(400);
    throw new Error('Name, email and message are required');
  }

  const contact = await Contact.create({ name, email, phone, subject, message });

  res.status(201).json({
    success: true,
    message: 'Your message has been submitted successfully',
    contact,
  });
});

// @desc    Get all contact messages
// @route   GET /api/contact
// @access  Private/Admin
const getContactMessages = asyncHandler(async (req, res) => {
  const messages = await Contact.find().sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: messages.length, messages });
});

// @desc    Update message status (New / Read / Resolved)
// @route   PUT /api/contact/:id
// @access  Private/Admin
const updateContactStatus = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error('Message not found');
  }

  contact.status = req.body.status || contact.status;
  await contact.save();

  res.status(200).json({ success: true, contact });
});

// @desc    Delete a contact message
// @route   DELETE /api/contact/:id
// @access  Private/Admin
const deleteContactMessage = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error('Message not found');
  }
  await contact.deleteOne();
  res.status(200).json({ success: true, message: 'Message deleted' });
});

module.exports = {
  createContactMessage,
  getContactMessages,
  updateContactStatus,
  deleteContactMessage,
};
