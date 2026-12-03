import Image from 'next/image';
import Link from 'next/link';

import BarbershopItem from '@/app/_components/barbershopItem';
import BookingItem from '@/app/_components/bookingItem';
import Header from '@/app/_components/header';
import SearchBar from '@/app/_components/searchBar';
import SectionName from '@/app/_components/sectionName';
import { Button } from '@/app/_components/ui/button';
import { getSessionUser } from '@/app/_lib/auth';
import { quickSearchOptions } from '@/app/_lib/barbershopSearch';
import { getConfirmedBookings } from '@/app/_lib/bookings';
import { formatDate } from '@/app/_lib/format';
import { db } from '@/app/_lib/prisma';

const Home = async () => {
  const user = await getSessionUser();
  const [barbershops, popularBarbershops, confirmedBookings] =
    await Promise.all([
      db.barbershop.findMany(),
      db.barbershop.findMany({ orderBy: { name: 'desc' } }),
      user ? getConfirmedBookings(user.id) : [],
    ]);
  const today = new Date();

  return (
    <div>
      <Header />

      <div className='p-5'>
        <h2 className='text-xl font-bold'>
          {user ? `Olá ${user.name}!` : 'Olá'}
        </h2>
        <p>
          <span className='capitalize'>{formatDate(today, 'eee, dd ')}</span>
          de
          <span className='capitalize'>{formatDate(today, ' MMMM')}</span>
        </p>

        <div className='mt-6'>
          <SearchBar />
        </div>

        <div className='mt-6 flex scrollbar-none gap-3 overflow-x-scroll'>
          {quickSearchOptions.map(option => (
            <Button
              key={option.title}
              className='gap-2'
              variant='secondary'
              render={<Link href={option.href} />}
              nativeButton={false}>
              <Image
                src={option.imageUrl}
                width={16}
                height={16}
                alt={option.title}
              />
              {option.title}
            </Button>
          ))}
        </div>

        <div className='relative mt-6 h-37.5 w-full'>
          <Image
            src='/banner-01.png'
            alt='Agende nos melhores com FSW Barber'
            loading='eager'
            fill
            className='rounded-xl object-cover'
          />
        </div>

        <SectionName title='Agendamentos' />

        <div className='flex scrollbar-none gap-3 overflow-x-auto'>
          {confirmedBookings.map(booking => (
            <BookingItem key={booking.id} booking={booking} />
          ))}
        </div>

        <SectionName title='recomendados' />

        <div className='flex scrollbar-none gap-4 overflow-auto'>
          {barbershops.map(barbershop => (
            <BarbershopItem key={barbershop.id} barbershop={barbershop} />
          ))}
        </div>

        <SectionName title='Populares' />

        <div className='flex scrollbar-none gap-4 overflow-auto'>
          {popularBarbershops.map(barbershop => (
            <BarbershopItem key={barbershop.id} barbershop={barbershop} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
