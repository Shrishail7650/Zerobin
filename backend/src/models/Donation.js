const { Schema, model } = require('mongoose');

const donationSchema = new Schema({
  category: { type: String, enum: ['Food', 'Clothes', 'Groceries'], required: true },
  title: { type: String, required: true },          // e.g., "Veg biryani"
  description: { type: String },
  quantity: { type: String },
  location: { type: String, required: true },
  contact: { type: String, required: true },
  donorName: { type: String },
  status: { type: String, enum: ['available', 'claimed', 'expired'], default: 'available' },
  expiresAt: { type: Date }, // Optional, for food
}, { timestamps: true });

// TTL index for expiresAt (only if set)
donationSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0, partialFilterExpression: { expiresAt: { $type: 'date' } } }
);

module.exports = model('Donation', donationSchema);
