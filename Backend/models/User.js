// server/models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  mobile: String,
  dob: Date,
  email: { type: String, unique: true },
  password: String,
});

module.exports = mongoose.model('User', userSchema);
