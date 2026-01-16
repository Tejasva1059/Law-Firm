import mongoose from 'mongoose'

const officeLocationSchema = new mongoose.Schema(
  {
    city: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    contactNumber: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true }
  },
  { timestamps: true }
)

export default mongoose.model('OfficeLocation', officeLocationSchema)
