const mongoose = require('mongoose');

const linkSchema = new mongoose.Schema(
  {
    shortCode: { type: String, unique: true, index: true },
    originalUrl: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    clicks: [
      {
        timestamp: { type: Date, default: Date.now },
        ip: String,
        userAgent: String,
        title: { type: String },
      },
    ],
    totalClicks: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

const Link = mongoose.model('Link', linkSchema);

module.exports = Link;
