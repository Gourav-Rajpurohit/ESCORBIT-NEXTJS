import connectDB from '@/lib/db';
import Service from '@/lib/models/Service';
import { successResponse, errorResponse } from '@/lib/response';

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');

    const filters = { isActive: true };
    if (type) {
      filters.type = type;
    }

    const services = await Service.find(filters).lean();
    return successResponse(200, 'EscOrbit services catalog retrieved.', services);
  } catch (error) {
    return errorResponse(500, error.message);
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const { title, type, description } = body;

    if (!title || !type || !description) {
      return errorResponse(400, 'Title, type, and description are required fields.');
    }

    const service = await Service.create(body);
    return successResponse(201, 'Service created successfully.', service);
  } catch (error) {
    return errorResponse(400, error.message);
  }
}
