'use server';

import { endOfDay, startOfDay } from 'date-fns';

import { db } from '../_lib/prisma';

interface GetDayBookingsParams {
  barbershopId: string;
  date: Date;
}

// Horários ocupados num dia, só da barbearia informada.
export const getDayBookings = async ({
  barbershopId,
  date,
}: GetDayBookingsParams) =>
  db.booking.findMany({
    where: {
      service: { barbershopId },
      date: { gte: startOfDay(date), lte: endOfDay(date) },
    },
    select: { date: true },
  });
