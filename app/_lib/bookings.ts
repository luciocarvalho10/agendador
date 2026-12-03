import { Prisma } from '@/prisma/generated/prisma/client';

import { db } from './prisma';

const bookingDetails = {
  service: { include: { barbershop: true } },
} satisfies Prisma.BookingInclude;

export type BookingWithDetails = Prisma.BookingGetPayload<{
  include: typeof bookingDetails;
}>;

export const isBookingConfirmed = (booking: { date: Date }) =>
  booking.date >= new Date();

export const getConfirmedBookings = (userId: string) =>
  db.booking.findMany({
    where: { userId, date: { gte: new Date() } },
    include: bookingDetails,
    orderBy: { date: 'asc' },
  });

export const getConcludedBookings = (userId: string) =>
  db.booking.findMany({
    where: { userId, date: { lt: new Date() } },
    include: bookingDetails,
    orderBy: { date: 'desc' },
  });
