'use server';

import { endOfDay, startOfDay } from 'date-fns';

import { db } from '../_lib/prisma';

export const getDayBookings = async (date: Date) =>
  db.booking.findMany({
    where: { date: { gte: startOfDay(date), lte: endOfDay(date) } },
    select: { date: true },
  });
