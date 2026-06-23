import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Client ID is required.'],
    },
    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: [true, 'Service ID is required.'],
    },
    requirements: {
      type: String,
      required: [true, 'Please supply details of your project requirements.'],
      trim: true,
    },
    status: {
      type: String,
      enum: {
        values: ['requested', 'approved', 'in-development', 'optimizing', 'launched', 'cancelled'],
        message: 'Status must be requested, approved, in-development, optimizing, launched, or cancelled.',
      },
      default: 'requested',
    },
    price: {
      type: Number,
      default: 0,
    },
    completionEstimate: {
      type: Date,
    },
    launchedUrl: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Order || mongoose.model('Order', orderSchema);
