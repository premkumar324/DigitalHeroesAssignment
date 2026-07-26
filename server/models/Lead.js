const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  budget: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    default: 'New',
    enum: ['New', 'Contacted', 'Closed'],
  },
}, {
  timestamps: true, // Automatically adds createdAt and updatedAt
});

// To ensure consistent API responses with the previous Prisma setup
// where the ID field is simply "id" instead of "_id"
leadSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: function (doc, ret) {
    ret.id = ret._id.toString();
    delete ret._id;
  }
});

module.exports = mongoose.model('Lead', leadSchema);
