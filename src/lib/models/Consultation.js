import mongoose from 'mongoose';

const consultationSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      required: [true, 'Please provide your name.'],
      trim: true,
    },
    clientEmail: {
      type: String,
      required: [true, 'Please provide your email address.'],
      trim: true,
      lowercase: true,
    },
    clientPhone: {
      type: String,
      trim: true,
    },
    businessName: {
      type: String,
      trim: true,
    },
    message: {
      type: String,
      required: [true, 'Please outline your business questions or request details.'],
      trim: true,
    },
    status: {
      type: String,
      enum: {
        values: ['pending', 'contacted', 'completed'],
        message: 'Status must be pending, contacted, or completed.',
      },
      default: 'pending',
    },
    scheduledDate: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Consultation || mongoose.model('Consultation', consultationSchema);
