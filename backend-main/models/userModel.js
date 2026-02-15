const mongoose = require("mongoose");
const { Schema } = mongoose;

const UserSchema = new Schema({
  // Remove timestamps: true from here if it exists
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  // ... any other fields
}, {
  timestamps: true  // Add it here as an option
});

const User = mongoose.model("User", UserSchema);
module.exports = User;