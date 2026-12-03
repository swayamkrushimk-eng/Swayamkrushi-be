import mongoose from 'mongoose'

const announcementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      default: ''
    },
    images: {
      type: [String],
      default: []
    },
    status: {
      type: String,
      enum: ['active', 'moved'],
      default: 'active',
      index: true
    },
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'EventImage',
      default: null
    }
  },
  {
    timestamps: true
  }
)

export default mongoose.model('Announcement', announcementSchema)
