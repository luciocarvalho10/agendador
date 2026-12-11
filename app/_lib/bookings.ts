import { Prisma } from '@/prisma/generated/prisma/client';

import { db } from './prisma';

const bookingDetails = {
  service: { include: { barbershop: true } },
} satisfies Prisma.BookingInclude;

type BookingWithDecimalPrice = Prisma.BookingGetPayload<{
  include: typeof bookingDetails;
}>;

// Decimal não atravessa a fronteira Server → Client; converte o preço para number.
const serializeBooking = (booking: BookingWithDecimalPrice) => ({
  ...booking,
  service: { ...booking.service, price: booking.service.price.toNumber() },
});

export type BookingWithDetails = ReturnType<typeof serializeBooking>;

export const getConfirmedBookings = async (userId: string) => {
  const bookings = await db.booking.findMany({
    where: { userId, date: { gte: new Date() } },
    include: bookingDetails,
    orderBy: { date: 'asc' },
  });
  return bookings.map(serializeBooking);
};

export const getConcludedBookings = async (userId: string) => {
  const bookings = await db.booking.findMany({
    where: { userId, date: { lt: new Date() } },
    include: bookingDetails,
    orderBy: { date: 'desc' },
  });
  return bookings.map(serializeBooking);
};
