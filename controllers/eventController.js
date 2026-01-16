import Event from '../models/Event.js'

export async function listEvents(req, res) {
  try {
    const events = await Event.find().sort({ date: 1 })
    res.json(events)
  } catch (error) {
    console.error('List events error', error)
    res.status(500).json({ message: 'Unable to fetch events' })
  }
}

export async function createEvent(req, res) {
  try {
    const event = await Event.create(req.body)
    res.status(201).json(event)
  } catch (error) {
    console.error('Create event error', error)
    res.status(500).json({ message: 'Unable to create event' })
  }
}

export async function updateEvent(req, res) {
  try {
    const { id } = req.params
    const updated = await Event.findByIdAndUpdate(id, req.body, { new: true })
    if (!updated) return res.status(404).json({ message: 'Event not found' })
    res.json(updated)
  } catch (error) {
    console.error('Update event error', error)
    res.status(500).json({ message: 'Unable to update event' })
  }
}

export async function deleteEvent(req, res) {
  try {
    const { id } = req.params
    const deleted = await Event.findByIdAndDelete(id)
    if (!deleted) return res.status(404).json({ message: 'Event not found' })
    res.json({ message: 'Deleted' })
  } catch (error) {
    console.error('Delete event error', error)
    res.status(500).json({ message: 'Unable to delete event' })
  }
}
