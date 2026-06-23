import connectDB from '@/lib/db';
import Service from '@/lib/models/Service';
import { successResponse, errorResponse } from '@/lib/response';

export async function GET(request, { params }) {
  try {
    await connectDB();
    const { id } = await params;
    
    const service = await Service.findById(id).lean();
    if (!service) {
      return errorResponse(404, 'Service or solution not found.');
    }
    
    return successResponse(200, 'Service details retrieved.', service);
  } catch (error) {
    return errorResponse(500, error.message);
  }
}
