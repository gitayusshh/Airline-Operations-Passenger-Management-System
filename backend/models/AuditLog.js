const mongoose = require('mongoose');
module.exports = mongoose.model('AuditLog', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  userName: String, action: String, resource: String, recordId: String,
  details: mongoose.Schema.Types.Mixed, ip: String
}, { timestamps: true }));
