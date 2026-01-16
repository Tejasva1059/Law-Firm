import Attorney from '../models/Attorney.js'
import Post from '../models/Post.js'

export async function search(req, res) {
  try {
    const { q } = req.query
    if (!q) return res.status(400).json({ message: 'Query is required' })

    const regex = new RegExp(q, 'i')

    const [attorneys, posts] = await Promise.all([
      Attorney.find({ $or: [{ name: regex }, { bio: regex }, { specialization: { $in: [q] } }] }).limit(10),
      Post.find({ $or: [{ title: regex }, { content: regex }, { tags: { $in: [q] } }] }).limit(10)
    ])

    res.json({ attorneys, posts })
  } catch (error) {
    console.error('Search error', error)
    res.status(500).json({ message: 'Unable to search right now' })
  }
}
