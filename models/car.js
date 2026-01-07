const mongoose = require('mongoose')

const carSchema = new mongoose.Schema({
  make: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  image: String,
  isElectric: { type: Boolean, default: false },
  price: { type: Number }
})

module.exports = mongoose.model('Car', carSchema)
