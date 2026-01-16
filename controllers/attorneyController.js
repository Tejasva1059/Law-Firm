import Attorney from '../models/Attorney.js'

export async function listAttorneys(req, res) {
  try {
    const { specialization, location, q } = req.query
    const filter = {}

    if (specialization) filter.specialization = { $in: [specialization] }
    if (location) filter['location.city'] = new RegExp(location, 'i')
    if (q) filter.$or = [{ name: new RegExp(q, 'i') }, { bio: new RegExp(q, 'i') }]

    const attorneys = await Attorney.find(filter).sort({ createdAt: -1 })
    res.json(attorneys)
  } catch (error) {
    console.error('List attorneys error', error)
    res.status(500).json({ message: 'Unable to fetch attorneys' })
  }
}

export async function createAttorney(req, res) {
  try {
    const attorney = await Attorney.create(req.body)
    res.status(201).json(attorney)
  } catch (error) {
    console.error('Create attorney error', error)
    res.status(500).json({ message: 'Unable to create attorney' })
  }
}

export async function updateAttorney(req, res) {
  try {
    const { id } = req.params
    const updated = await Attorney.findByIdAndUpdate(id, req.body, { new: true })
    if (!updated) return res.status(404).json({ message: 'Attorney not found' })
    res.json(updated)
  } catch (error) {
    console.error('Update attorney error', error)
    res.status(500).json({ message: 'Unable to update attorney' })
  }
}

export async function deleteAttorney(req, res) {
  try {
    const { id } = req.params
    const deleted = await Attorney.findByIdAndDelete(id)
    if (!deleted) return res.status(404).json({ message: 'Attorney not found' })
    res.json({ message: 'Deleted' })
  } catch (error) {
    console.error('Delete attorney error', error)
    res.status(500).json({ message: 'Unable to delete attorney' })
  }
}
