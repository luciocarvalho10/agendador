'use server';

import { revalidatePath } from 'next/cache';

import { getSessionUser } from '../_lib/auth';
import { db } from '../_lib/prisma';

interface CreateBookingParams {
  date: Date;
  serviceId: string;
}

export const createBooking = async ({
  date,
  serviceId,
}: CreateBookingParams) => {
  const user = await getSessionUser();

  if (!user) {
    throw new Error('Usuário não autenticado!');
  }

  await db.booking.create({ data: { date, serviceId, userId: user.id } });

  revalidatePath('/', 'layout');
};
