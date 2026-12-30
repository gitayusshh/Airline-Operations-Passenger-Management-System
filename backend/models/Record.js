const mongoose = require('mongoose');

const recordSchema = new mongoose.Schema({
  resource: { type: String, required: true, index: true },
  data: { type: mongoose.Schema.Types.Mixed, required: true, default: {} },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true, minimize: false });

recordSchema.index({ resource: 1, 'data.pnr': 1 }, { unique: true, sparse: true });
recordSchema.index({ resource: 1, 'data.tagId': 1 }, { unique: true, sparse: true });
recordSchema.index({ resource: 1, 'data.flightNumber': 1 }, { sparse: true });
module.exports = mongoose.model('Record', recordSchema);
