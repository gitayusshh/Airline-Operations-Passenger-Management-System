
const mongoose = require('mongoose');

const recordSchema = new mongoose.Schema(
  {
    resource: {
      type: String,
      required: true,
      index: true,
    },

    data: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
      default: {},
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
    minimize: false,
  }
);

// PNR must be unique only for booking records.
recordSchema.index(
  { resource: 1, 'data.pnr': 1 },
  {
    unique: true,
    partialFilterExpression: {
      resource: 'bookings',
      'data.pnr': { $type: 'string' },
    },
  }
);

// Baggage tag must be unique only for baggage records.
recordSchema.index(
  { resource: 1, 'data.tagId': 1 },
  {
    unique: true,
    partialFilterExpression: {
      resource: 'baggage',
      'data.tagId': { $type: 'string' },
    },
  }
);

// Flight number must be unique only for flight records.
recordSchema.index(
  { resource: 1, 'data.flightNumber': 1 },
  {
    unique: true,
    partialFilterExpression: {
      resource: 'flights',
      'data.flightNumber': { $type: 'string' },
    },
  }
);

module.exports = mongoose.model('Record', recordSchema);
