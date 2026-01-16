import mongoose from 'mongoose'

const localizedString = {
  type: Map,
  of: String,
  default: undefined
}

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    titleLocalized: localizedString,
    date: { type: Date, required: true },
    location: { type: String, required: true },
    description: { type: String, default: '' },
    descriptionLocalized: localizedString
  },
  { timestamps: true }
)

export default mongoose.model('Event', eventSchema)
