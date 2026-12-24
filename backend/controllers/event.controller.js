const mongoose = require('mongoose')
const Event = require('../models/Event')

async function createEvent(req, res, next) {
  try {
    const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {}
    const requiredFields = ['title', 'description', 'category', 'venue', 'eventDate', 'maxParticipants']
    if (requiredFields.some((field) => body[field] === undefined || body[field] === '')) {
      return res.status(400).json({ message: 'All event fields are required.' })
    }

    const event = await Event.create(body)
    return res.status(201).json(event)
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ message: error.message })
    }
    return next(error)
  }
}

async function getEvents(req, res, next) {
  try {
    const events = await Event.find().sort({ eventDate: 1 })
    return res.json(events)
  } catch (error) {
    return next(error)
  }
}

async function deleteEvent(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid event id.' })
    }
    const event = await Event.findByIdAndDelete(req.params.id)
    if (!event) return res.status(404).json({ message: 'Event not found.' })
    return res.json({ message: 'Event deleted successfully.' })
  } catch (error) {
    return next(error)
  }
}

module.exports = { createEvent, getEvents, deleteEvent }
