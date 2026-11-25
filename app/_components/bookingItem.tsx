import { format, isFuture } from 'date-fns';
import { ptBR as locale } from 'date-fns/locale';
import Image from 'next/image';

import { Prisma } from '@/prisma/generated/prisma/client';

import servicePriceDecimalToNumber from '../_lib/servicePriceDecimalToNumber';
import BookingSheet from './bookingSheet';
import PhoneItem from './phoneItem';
import { Avatar, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet';

interface BookingItemProps {
  booking: Prisma.BookingGetPayload<{
    include: {
      service: {
        include: {
          barbershop: true;
        };
      };
    };
  }>;
}

const BookingItem = async ({ booking }: BookingItemProps) => {
  const { barbershop, ...service } = {
    ...booking.service,
    ...servicePriceDecimalToNumber(booking.service),
  };
  const isConfirmed = isFuture(booking.date);

  const formatedDate = (type: string) => format(booking.date, type, { locale });
  const newBooking = { ...service, ...booking };

  return (
    <Sheet>
      <SheetTrigger className='w-full'>
        <Card>
          <CardContent className='flex justify-between'>
            <div className='flex flex-col gap-2 py-5'>
              <Badge
                className='w-fit'
                variant={isConfirmed ? 'default' : 'secondary'}>
                {isConfirmed ? 'Confirmado' : 'Finalizado'}
              </Badge>
              <h3 className='font-semibold'>{service?.name}</h3>

              <div className='flex items-center gap-2'>
                <Avatar className='h-6 w-6'>
                  <AvatarImage src={barbershop.imageUrl} />
                </Avatar>
                <p className='text-sm'>{barbershop?.name}</p>
              </div>
            </div>

            <div className='flex flex-col items-center justify-center border-l-2 border-solid px-5 capitalize'>
              <p className='text-sm'>{formatedDate('MMMM')}</p>
              <p className='text-2xl'>{formatedDate('dd')}</p>
              <p className='text-sm'>{formatedDate('HH:mm')}</p>
            </div>
          </CardContent>
        </Card>
      </SheetTrigger>
      <SheetContent className='w-[90%]'>
        <SheetHeader>
          <SheetTitle>Informações da Reserva</SheetTitle>
        </SheetHeader>

        <div className='relative mx-4 flex h-45 w-auto items-end'>
          <Image
            src='/map.png'
            alt={`Mapa da barbearia ${barbershop.name}`}
            fill
            className='rounded-xl object-cover'
          />

          <Card className='z-50 mx-5 mb-3 w-full'>
            <CardContent className='flex items-center gap-3'>
              <Avatar>
                <AvatarImage src={barbershop.imageUrl} />
              </Avatar>
              <div>
                <h3 className='font-bold'>{barbershop.name}</h3>
                <p className='text-xs'>{barbershop.address}</p>
              </div>
            </CardContent>
          </Card>
        </div>
        {/* TODO Continuar aula 11 42m */}
        <div className='mx-4 mt-6'>
          <Badge
            className='w-fit'
            variant={isConfirmed ? 'default' : 'secondary'}>
            {isConfirmed ? 'Confirmado' : 'Finalizado'}
          </Badge>

          <Card className='mt-3 mb-6'>
            <CardContent className='space-y-3'>
              <div className='flex items-center justify-between'>
                <h2 className='font-bold'>{service.name}</h2>

                <p className='text-sm font-bold'>
                  {Intl.NumberFormat('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  }).format(Number(service.price))}
                </p>
              </div>

              <div className='flex items-center justify-between'>
                <h2 className='text-sm text-gray-400'>Data</h2>
                <p className='text-sm'>
                  {format(booking.date, "d 'de' MMMM", {
                    locale,
                  })}
                </p>
              </div>

              <div className='flex items-center justify-between'>
                <h2 className='text-sm text-gray-400'>Horário</h2>
                <h2 className='text-sm'>
                  {format(booking.date, 'HH:mm', { locale })}
                </h2>
              </div>

              <div className='flex items-center justify-between'>
                <h2 className='text-sm text-gray-400'>Barbearia</h2>
                <h2 className='text-sm'>{barbershop.name}</h2>
              </div>
            </CardContent>
          </Card>

          <div className='space-y-3'>
            {barbershop.phones.map((phone, index) => (
              <PhoneItem key={index} phone={phone} />
            ))}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default BookingItem;
