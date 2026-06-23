import connectDB from '@/lib/db';
import Order from '@/lib/models/Order';
import { successResponse, errorResponse } from '@/lib/response';

export async function GET(request) {
  try {
    await connectDB();
    const orders = await Order.find().populate('clientId', 'name email').populate('serviceId', 'title type').sort({ createdAt: -1 }).lean();
    return successResponse(200, 'Orders retrieved.', orders);
  } catch (error) {
    return errorResponse(500, error.message);
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const { clientId, serviceId, requirements } = body;

    if (!clientId || !serviceId || !requirements) {
      return errorResponse(400, 'Client ID, Service ID, and requirements are required.');
    }

    const order = await Order.create(body);
    return successResponse(201, 'Order created successfully.', order);
  } catch (error) {
    return errorResponse(400, error.message);
  }
}
