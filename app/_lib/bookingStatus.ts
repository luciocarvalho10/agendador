export const isBookingConfirmed = (booking: { date: Date }) =>
  booking.date >= new Date();
