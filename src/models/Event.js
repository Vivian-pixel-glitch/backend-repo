// models/Event.js
const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  eventType: { type: String, required: true },
  guests: { type: Number, required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'Owner' },
  date: { type: String, required: true },
  notes: { type: String },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // ✅ added
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);

