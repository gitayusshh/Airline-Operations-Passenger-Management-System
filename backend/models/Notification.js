const mongoose = require('mongoose');
module.exports = mongoose.model('Notification', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: { type: String, required: true }, message: String, type: { type: String, default: 'info' },
  read: { type: Boolean, default: false }, relatedResource: String, relatedId: String
}, { timestamps: true }));
