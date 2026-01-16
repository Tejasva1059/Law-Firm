import mongoose from 'mongoose'

const localizedString = {
  type: Map,
  of: String,
  default: undefined // e.g., { en: 'English bio', hi: 'Hindi bio' }
}

const attorneySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 150 },
    specialization: { type: [String], default: [], index: true },
    bio: { type: String, default: '' },
    bioLocalized: localizedString,
    profileImage: { type: String, default: '' },
    yearsExperience: { type: Number, min: 0, default: 0 },
    languages: { type: [String], default: [] },
    location: {
      city: { type: String, trim: true },
      country: { type: String, trim: true },
      address: { type: String, trim: true }
    }
  },
  { timestamps: true }
)

export default mongoose.model('Attorney', attorneySchema)
