import Post from '../models/Post.js'

export async function listPosts(req, res) {
  try {
    const { category, tag, q } = req.query
    const filter = {}
    if (category) filter.category = category
    if (tag) filter.tags = { $in: [tag] }
    if (q) filter.$or = [{ title: new RegExp(q, 'i') }, { content: new RegExp(q, 'i') }]

    const posts = await Post.find(filter).populate('author', 'name role').sort({ publishedDate: -1 })
    res.json(posts)
  } catch (error) {
    console.error('List posts error', error)
    res.status(500).json({ message: 'Unable to fetch posts' })
  }
}

export async function createPost(req, res) {
  try {
    const post = await Post.create({ ...req.body, author: req.user._id })
    res.status(201).json(post)
  } catch (error) {
    console.error('Create post error', error)
    res.status(500).json({ message: 'Unable to create post' })
  }
}

export async function updatePost(req, res) {
  try {
    const { id } = req.params
    const updated = await Post.findByIdAndUpdate(id, req.body, { new: true })
    if (!updated) return res.status(404).json({ message: 'Post not found' })
    res.json(updated)
  } catch (error) {
    console.error('Update post error', error)
    res.status(500).json({ message: 'Unable to update post' })
  }
}

export async function deletePost(req, res) {
  try {
    const { id } = req.params
    const deleted = await Post.findByIdAndDelete(id)
    if (!deleted) return res.status(404).json({ message: 'Post not found' })
    res.json({ message: 'Deleted' })
  } catch (error) {
    console.error('Delete post error', error)
    res.status(500).json({ message: 'Unable to delete post' })
  }
}
