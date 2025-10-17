const mongoose = require('mongoose');

const sosSchema = new mongoose.Schema({
  reporterName: { type: String },
  type: { type: String, required: true }, // e.g., medical, crime, fire
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
  },
  description: { type: String },
  status: { type: String, default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('SOS', sosSchema);
