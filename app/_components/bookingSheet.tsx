import { Booking, Prisma } from '@/prisma/generated/prisma/client';

interface BookingSheetProps {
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
const BookingSheet = ({ booking }: BookingSheetProps) => {
  return <>{booking}</>;
};

export default BookingSheet;
