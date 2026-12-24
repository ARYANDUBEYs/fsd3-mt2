const mongoose = require('mongoose')
const Event = require('../models/Event')
const Registration = require('../models/Registration')

async function createRegistration(req, res, next) {
  try {
    const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {}
    const requiredFields = ['studentName', 'rollNumber', 'email', 'department', 'eventId']
    if (requiredFields.some((field) => typeof body[field] !== 'string' || !body[field].trim())) {
      return res.status(400).json({ message: 'All registration fields are required.' })
    }
    if (!mongoose.isValidObjectId(body.eventId)) {
      return res.status(400).json({ message: 'Invalid event id.' })
    }

    const event = await Event.findById(body.eventId)
    if (!event) return res.status(404).json({ message: 'Selected event does not exist.' })

    const registration = await Registration.create(body)
    return res.status(201).json(registration)
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'This student is already registered for this event.' })
    }
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ message: error.message })
    }
    return next(error)
  }
}

async function getRegistrations(req, res, next) {
  try {
    const registrations = await Registration.find()
      .populate('eventId', 'title description category venue eventDate maxParticipants')
      .sort({ createdAt: -1 })
    return res.json(registrations)
  } catch (error) {
    return next(error)
  }
}

module.exports = { createRegistration, getRegistrations }
