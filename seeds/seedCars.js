const mongoose = require('mongoose')
const dotenv = require('dotenv')
dotenv.config()

const Car = require('../models/car')

const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/plants-app'

async function seed() {
  let didConnect = false
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(mongoURI)
    didConnect = true
    console.log('Connected to MongoDB for seeding')
  } else if (mongoose.connection.readyState === 2) {
    // connection in progress - wait until connected
    await new Promise((resolve, reject) => {
      mongoose.connection.once('connected', resolve)
      mongoose.connection.once('error', reject)
    })
    console.log('Using existing connecting MongoDB connection')
  }

  const sampleCars = [
    { make: 'Tesla', model: 'Model 3', year: 2021, isElectric: true, price: 39999, image: '' },
    { make: 'Toyota', model: 'Camry', year: 2018, isElectric: false, price: 18999, image: '' },
    { make: 'Ford', model: 'Mustang', year: 2019, isElectric: false, price: 25999, image: '' }
  ]

  await Car.deleteMany({})
  const created = await Car.insertMany(sampleCars)
  console.log(`Inserted ${created.length} cars`)

  if (didConnect) {
    await mongoose.disconnect()
    console.log('Disconnected')
  }
}

module.exports = { seed }

if (require.main === module) {
  seed().catch(err => {
    console.error(err)
    process.exit(1)
  })
}
