/**
 * Starter placeholder for user interaction tracking.
 * Useful for tracking button clicks, conversions, custom events.
 */

export const trackEvent = (eventName, eventData) => {
  console.log(`[Tracking] Event: ${eventName}`, eventData || {});
};

export const trackConversion = (conversionName, value) => {
  console.log(`[Tracking] Conversion: ${conversionName} | Value: ${value || 0}`);
};
