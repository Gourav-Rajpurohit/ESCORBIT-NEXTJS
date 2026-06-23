import connectDB from '@/lib/db';
import Consultation from '@/lib/models/Consultation';
import { successResponse, errorResponse } from '@/lib/response';

export async function GET(request) {
  try {
    await connectDB();
    const consultations = await Consultation.find().sort({ createdAt: -1 }).lean();
    return successResponse(200, 'Consultations retrieved.', consultations);
  } catch (error) {
    return errorResponse(500, error.message);
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const { clientName, clientEmail, message } = body;

    if (!clientName || !clientEmail || !message) {
      return errorResponse(400, 'Name, email, and message are required.');
    }

    const consultation = await Consultation.create(body);
    return successResponse(201, 'Consultation request submitted.', consultation);
  } catch (error) {
    return errorResponse(400, error.message);
  }
}
