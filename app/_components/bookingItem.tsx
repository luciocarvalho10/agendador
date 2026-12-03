import Image from 'next/image';

import { BookingWithDetails, isBookingConfirmed } from '../_lib/bookings';
import { formatDate } from '../_lib/format';
import BookingSummary from './bookingSummary';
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

const StatusBadge = ({ confirmed }: { confirmed: boolean }) => (
  <Badge className='w-fit' variant={confirmed ? 'default' : 'secondary'}>
    {confirmed ? 'Confirmado' : 'Finalizado'}
  </Badge>
);

const BookingItem = ({ booking }: { booking: BookingWithDetails }) => {
  const { service } = booking;
  const { barbershop } = service;
  const confirmed = isBookingConfirmed(booking);

  return (
    <Sheet>
      <SheetTrigger className='w-full'>
        <Card>
          <CardContent className='flex justify-between'>
            <div className='flex flex-col gap-2 py-5'>
              <StatusBadge confirmed={confirmed} />
              <h3 className='font-semibold'>{service.name}</h3>

              <div className='flex items-center gap-2'>
                <Avatar className='h-6 w-6'>
                  <AvatarImage src={barbershop.imageUrl} />
                </Avatar>
                <p className='text-sm'>{barbershop.name}</p>
              </div>
            </div>

            <div className='flex flex-col items-center justify-center border-l-2 border-solid px-5 capitalize'>
              <p className='text-sm'>{formatDate(booking.date, 'MMMM')}</p>
              <p className='text-2xl'>{formatDate(booking.date, 'dd')}</p>
              <p className='text-sm'>{formatDate(booking.date, 'HH:mm')}</p>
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
        {/* TODO Continuar aula 11 49m */}
        <div className='mx-4 mt-6'>
          <StatusBadge confirmed={confirmed} />

          <BookingSummary
            className='mt-3 mb-6'
            serviceName={service.name}
            price={service.price.toNumber()}
            date={booking.date}
            barbershopName={barbershop.name}
          />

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
