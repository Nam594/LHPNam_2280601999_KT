const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: {
    type: String,
    default: "",
    trim: true
  },
  isDelete: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Middleware to exclude deleted roles
roleSchema.pre(/^find/, function(next) {
  this.find({ isDelete: { $ne: true } });
  next();
});

module.exports = mongoose.model('Role', roleSchema);