'use server';

import { isPast } from 'date-fns';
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

  if (isPast(date)) {
    throw new Error('Não é possível reservar um horário que já passou!');
  }

  const service = await db.barbershopService.findUnique({
    where: { id: serviceId },
    select: { barbershopId: true },
  });

  if (!service) {
    throw new Error('Serviço não encontrado!');
  }

  const slotTaken = await db.booking.findFirst({
    where: { date, service: { barbershopId: service.barbershopId } },
    select: { id: true },
  });

  if (slotTaken) {
    throw new Error('Este horário já está reservado nesta barbearia!');
  }

  await db.booking.create({ data: { date, serviceId, userId: user.id } });

  revalidatePath('/', 'layout');
};
