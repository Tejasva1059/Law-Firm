import Inquiry from '../models/Inquiry.js'

export async function createInquiry(req, res) {
  try {
    const inquiry = await Inquiry.create(req.body)
    res.status(201).json({ message: 'Inquiry received', inquiry })
  } catch (error) {
    console.error('Create inquiry error', error)
    res.status(500).json({ message: 'Unable to submit inquiry' })
  }
}
