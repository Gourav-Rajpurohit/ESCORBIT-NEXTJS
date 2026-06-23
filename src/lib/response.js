import { NextResponse } from 'next/server';

/**
 * Sends a success JSON response for Next.js App Router.
 * @param {number} status - HTTP status code.
 * @param {string} message - Feedback message.
 * @param {any} data - Content payload.
 */
export const successResponse = (status = 200, message = 'Success', data = null) => {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
    },
    { status }
  );
};

/**
 * Sends an error JSON response for Next.js App Router.
 * @param {number} status - HTTP status code.
 * @param {string} message - Error details.
 * @param {any} errors - Extra error fields or structure.
 */
export const errorResponse = (status = 500, message = 'Error', errors = null) => {
  return NextResponse.json(
    {
      success: false,
      message,
      errors,
    },
    { status }
  );
};
