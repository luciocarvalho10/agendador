import { notFound } from 'next/navigation';

import BookingItem from '../_components/bookingItem';
import Header from '../_components/header';
import SectionName from '../_components/sectionName';
import { getSessionUser } from '../_lib/auth';
import { getConcludedBookings, getConfirmedBookings } from '../_lib/bookings';

const Bookings = async () => {
  const user = await getSessionUser();

  if (!user) {
    // TODO MOSTRAR POP-UP DE LOGIN
    notFound();
  }

  const [confirmedBookings, concludedBookings] = await Promise.all([
    getConfirmedBookings(user.id),
    getConcludedBookings(user.id),
  ]);

  return (
    <>
      <Header />

      <div className='space-y-3 p-5'>
        <h1 className='text-xl font-bold'>Agendamentos</h1>

        {confirmedBookings.length > 0 && (
          <>
            <SectionName title='Confirmados' />

            {confirmedBookings.map(booking => (
              <BookingItem key={booking.id} booking={booking} />
            ))}
          </>
        )}

        {concludedBookings.length > 0 && (
          <>
            <SectionName title='Concluídos' />

            {concludedBookings.map(booking => (
              <BookingItem key={booking.id} booking={booking} />
            ))}
          </>
        )}
      </div>
    </>
  );
};

export default Bookings;
