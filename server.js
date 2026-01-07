const express = require('express')
const mongoose = require('mongoose')
const methodOverride = require('method-override')
const dotenv = require('dotenv')
const session = require('express-session')
const flash = require('connect-flash')
const path = require('path')

dotenv.config()

const Car = require('./models/car')

const app = express()
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use(express.urlencoded({ extended: true }))
app.use(methodOverride('_method'))
app.use(express.static(path.join(__dirname, 'public')))

app.use(session({ secret: process.env.SESSION_SECRET || 'keyboard cat', resave: false, saveUninitialized: false }))
app.use(flash())

app.use((req, res, next) => {
  res.locals.success = req.flash('success')
  res.locals.error = req.flash('error')
  next()
})

const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/plants-app'
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error', err))

app.get('/', (req, res) => res.redirect('/cars'))

// INDEX
app.get('/cars', async (req, res) => {
  const cars = await Car.find({})
  res.render('cars/index', { cars })
})

// NEW
app.get('/cars/new', (req, res) => {
  res.render('cars/new', { car: {}, errors: null })
})

// CREATE
app.post('/cars', async (req, res) => {
  try {
    // checkbox handling
    if (req.body.isElectric === 'true' || req.body.isElectric === 'on') req.body.isElectric = true
    else req.body.isElectric = false
    const car = new Car(req.body)
    await car.save()
    req.flash('success', 'Car created successfully')
    res.redirect(`/cars/${car._id}`)
  } catch (err) {
    res.status(400).render('cars/new', { car: req.body, errors: err.errors })
  }
})

// SHOW
app.get('/cars/:id', async (req, res) => {
  const car = await Car.findById(req.params.id)
  if (!car) return res.status(404).send('Car not found')
  res.render('cars/show', { car })
})

// EDIT
app.get('/cars/:id/edit', async (req, res) => {
  const car = await Car.findById(req.params.id)
  if (!car) return res.redirect('/cars')
  res.render('cars/edit', { car, errors: null })
})

// UPDATE
app.put('/cars/:id', async (req, res) => {
  try {
    if (req.body.isElectric === 'true' || req.body.isElectric === 'on') req.body.isElectric = true
    else req.body.isElectric = false
    const car = await Car.findByIdAndUpdate(req.params.id, req.body, { runValidators: true, new: true })
    req.flash('success', 'Car updated successfully')
    res.redirect(`/cars/${car._id}`)
  } catch (err) {
    const car = await Car.findById(req.params.id)
    res.status(400).render('cars/edit', { car: Object.assign(car || {}, req.body), errors: err.errors })
  }
})

// DELETE
app.delete('/cars/:id', async (req, res) => {
  await Car.findByIdAndDelete(req.params.id)
  req.flash('success', 'Car deleted')
  res.redirect('/cars')
})

const port = process.env.PORT || 3000
if (require.main === module) {
  app.listen(port, () => console.log(`Server running on port ${port}`))
}

module.exports = app
