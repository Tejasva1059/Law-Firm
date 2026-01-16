import mongoose from 'mongoose'

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true, match: /.+@.+\..+/ },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true }
  },
  { timestamps: true }
)

export default mongoose.model('Inquiry', inquirySchema)
