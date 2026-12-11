'use server';

import { revalidatePath } from 'next/cache';

import { getSessionUser } from '@/app/_lib/auth';
import { db } from '@/app/_lib/prisma';

export const deleteBooking = async (bookingId: string) => {
  const user = await getSessionUser();

  if (!user) {
    throw new Error('Usuário não autenticado!');
  }

  // Filtra também pelo dono: só apaga se a reserva for do usuário logado.
  const { count } = await db.booking.deleteMany({
    where: { id: bookingId, userId: user.id },
  });

  if (count === 0) {
    throw new Error('Reserva não encontrada!');
  }

  revalidatePath('/', 'layout');
};
