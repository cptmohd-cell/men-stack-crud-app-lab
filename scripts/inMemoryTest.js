const { MongoMemoryServer } = require('mongodb-memory-server')
const { seed } = require('../seeds/seedCars')
const fetch = global.fetch || require('node-fetch')

;(async () => {
  const mongod = await MongoMemoryServer.create()
  const uri = mongod.getUri()
  console.log('In-memory MongoDB URI:', uri)

  process.env.MONGO_URI = uri

  // Require the app after setting MONGO_URI so server connects to in-memory DB
  const app = require('../server')

  // start server on random port
  const server = app.listen(0)
  const port = server.address().port
  console.log('Test server listening on port', port)

  try {
    // Seed DB
    await seed()

    // Smoke test: create a new car via POST
    const postBody = new URLSearchParams()
    postBody.append('make', 'Honda')
    postBody.append('model', 'Civic')
    postBody.append('year', '2020')
    postBody.append('isElectric', 'false')
    postBody.append('price', '15999')

    const postRes = await fetch(`http://127.0.0.1:${port}/cars`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: postBody.toString()
    })
    console.log('POST /cars status', postRes.status)

    const getRes = await fetch(`http://127.0.0.1:${port}/cars`)
    const html = await getRes.text()
    console.log('GET /cars length', html.length)

    console.log('Smoke test completed — shutting down')
  } catch (err) {
    console.error('Test failed:', err)
  } finally {
    server.close()
    await mongod.stop()
    process.exit(0)
  }
})()
