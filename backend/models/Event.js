const mongoose = require('mongoose')

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  category: {
    type: String,
    required: true,
    enum: ['Workshop', 'Seminar', 'Hackathon', 'Competition'],
  },
  venue: { type: String, required: true, trim: true },
  eventDate: { type: Date, required: true },
  maxParticipants: { type: Number, required: true, min: 1, validate: Number.isInteger },
}, { timestamps: true, collection: 'events' })

module.exports = mongoose.model('Event', eventSchema)
