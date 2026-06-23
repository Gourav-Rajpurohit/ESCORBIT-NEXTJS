import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide the service title.'],
      unique: true,
      trim: true,
    },
    type: {
      type: String,
      required: [true, 'Please provide the service type.'],
      enum: {
        values: ['solution', 'supporting'],
        message: 'Type must be either solution or supporting.',
      },
    },
    description: {
      type: String,
      required: [true, 'Please provide the service description.'],
      trim: true,
    },
    problemsSolved: {
      type: [String],
      default: [],
    },
    features: {
      type: [String],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Service || mongoose.model('Service', serviceSchema);
