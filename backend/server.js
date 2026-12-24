require('dotenv').config()

const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')
const eventRoutes = require('./routes/event.routes')
const registrationRoutes = require('./routes/registration.routes')

const app = express()
const port = process.env.PORT || 5000

app.use(cors())
app.use(express.json())
app.use('/api/events', eventRoutes)
app.use('/api/registrations', registrationRoutes)

app.use((req, res) => {
  res.status(404).json({ message: 'API endpoint not found.' })
})

app.use((error, req, res, next) => {
  console.error(error)
  if (res.headersSent) return next(error)
  if (error instanceof SyntaxError && error.status === 400 && Object.prototype.hasOwnProperty.call(error, 'body')) {
    return res.status(400).json({ message: 'Invalid JSON request body.' })
  }
  return res.status(500).json({ message: 'Server error. Please try again.' })
})

connectDB()
  .then(() => {
    app.listen(port, () => console.log(`Server running at http://localhost:${port}`))
  })
  .catch((error) => {
    console.error('Unable to start the server:', error.message)
    process.exitCode = 1
  })
