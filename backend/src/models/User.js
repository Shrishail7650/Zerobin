const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6, // ✅ basic validation
    },
    role: {
      type: String,
      enum: ['donor', 'ngo', 'admin'], // ✅ restricts role
      required: true,
    }
  },
  { timestamps: true } // ✅ automatically adds createdAt & updatedAt
);

module.exports = mongoose.model('User', userSchema);
