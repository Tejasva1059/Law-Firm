import mongoose from 'mongoose'

const localizedString = {
  type: Map,
  of: String,
  default: undefined
}

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    titleLocalized: localizedString,
    content: { type: String, required: true },
    contentLocalized: localizedString,
    category: { type: String, trim: true, default: 'news' },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    publishedDate: { type: Date, default: Date.now },
    tags: { type: [String], default: [], index: true }
  },
  { timestamps: true }
)

export default mongoose.model('Post', postSchema)
