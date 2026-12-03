'use client';

import Image from 'next/image';
import { useSession } from 'next-auth/react';
import { useState } from 'react';

import { formatPrice } from '../_lib/format';
import { SerializedService } from '../_lib/servicePriceDecimalToNumber';
import BookingSheet from './bookingSheet';
import SignInDialog from './signInDialog';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Dialog } from './ui/dialog';
import { Sheet } from './ui/sheet';

interface ServiceItemProps {
  service: SerializedService;
  barbershopName: string;
}

const ServiceItem = ({ service, barbershopName }: ServiceItemProps) => {
  const { data } = useSession();
  const [signInDialogIsOpen, setSignInDialogIsOpen] = useState(false);
  const [bookingSheetIsOpen, setBookingSheetIsOpen] = useState(false);

  const handleBookingClick = () =>
    data?.user ? setBookingSheetIsOpen(true) : setSignInDialogIsOpen(true);

  return (
    <>
      <Card>
        <CardContent className='flex items-center gap-3'>
          <div className='relative max-h-27.5 min-h-27.5 max-w-27.5 min-w-27.5'>
            <Image
              loading='eager'
              src={service.imageUrl}
              alt={service.name}
              fill
              className='rounded-lg object-cover'
              sizes='auto'
            />
          </div>

          <div className='flex-1 space-y-2'>
            <h3 className='text-sm font-semibold'>{service.name}</h3>
            <p className='text-sm text-gray-400'>{service.description}</p>

            <div className='flex items-center justify-between'>
              <p className='text-primary text-sm font-bold'>
                {formatPrice(service.price)}
              </p>

              <Button
                variant='secondary'
                size='sm'
                onClick={handleBookingClick}
                className='bg-secondary hover:bg-primary/90 rounded-lg p-2 text-sm font-semibold text-white transition-colors'>
                Reservar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Sheet open={bookingSheetIsOpen} onOpenChange={setBookingSheetIsOpen}>
        <BookingSheet
          service={service}
          barbershopName={barbershopName}
          onBooked={() => setBookingSheetIsOpen(false)}
        />
      </Sheet>

      <Dialog open={signInDialogIsOpen} onOpenChange={setSignInDialogIsOpen}>
        <SignInDialog />
      </Dialog>
    </>
  );
};

export default ServiceItem;
