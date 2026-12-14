'use client';

import { addDays, isFuture, set } from 'date-fns';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { createBooking } from '../_actions/createBooking';
import { getDayBookings } from '../_actions/getDayBookings';
import { formatDate, locale } from '../_lib/format';
import { SerializedService } from '../_lib/servicePriceDecimalToNumber';
import BookingSummary from './bookingSummary';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import { SheetContent, SheetFooter, SheetHeader, SheetTitle } from './ui/sheet';

const TIME_LIST = [
  '08:00',
  '08:30',
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
  '20:00',
];

const atTime = (day: Date, time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  return set(day, { hours, minutes, seconds: 0, milliseconds: 0 });
};

// Esconde horários já passados (relevante quando o dia selecionado é hoje) e os já reservados.
const freeTimes = (day: Date, bookings: { date: Date }[]) =>
  TIME_LIST.filter(
    time =>
      isFuture(atTime(day, time)) &&
      !bookings.some(booking => formatDate(booking.date, 'HH:mm') === time),
  );

const calendarStyles = {
  root: { width: '100%', backgroundColor: 'transparent', padding: '16px' },
  caption_label: {
    width: '100%',
    textTransform: 'capitalize',
    textAlign: 'center',
  },
  weekday: { width: '100%', textTransform: 'capitalize' },
  day: { width: '100%' },
  day_button: { width: '100%' },
  button_previous: { width: '32px', height: '32px', borderColor: 'grey' },
  button_next: { width: '32px', height: '32px', borderColor: 'grey' },
} as const;

interface BookingSheetProps {
  service: SerializedService;
  barbershopName: string;
  onBooked: () => void;
}

const BookingSheet = ({
  service,
  barbershopName,
  onBooked,
}: BookingSheetProps) => {
  const [selectedDay, setSelectedDay] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>();
  const [dayBookings, setDayBookings] = useState<{ date: Date }[]>([]);

  useEffect(() => {
    if (!selectedDay) return;

    let stale = false;
    getDayBookings({
      barbershopId: service.barbershopId,
      date: selectedDay,
    }).then(bookings => {
      if (!stale) setDayBookings(bookings);
    });

    return () => {
      stale = true;
    };
  }, [selectedDay, service.barbershopId]);

  const handleDaySelect = (day: Date | undefined) => {
    setSelectedDay(day);
    setSelectedTime(undefined);
    setDayBookings([]);
  };

  const availableTimes = selectedDay ? freeTimes(selectedDay, dayBookings) : [];

  const selectedDate =
    selectedDay && selectedTime && atTime(selectedDay, selectedTime);

  const handleCreateBooking = async () => {
    if (!selectedDate) return;

    try {
      await createBooking({ date: selectedDate, serviceId: service.id });
      toast.success('Reserva criada com sucesso!');
      onBooked();
    } catch (error) {
      console.error(error);
      toast.error('Erro ao criar reserva!');
    }
  };

  return (
    <SheetContent className='gap-0'>
      <SheetHeader className='items-center'>
        <SheetTitle>Fazer Reserva</SheetTitle>
      </SheetHeader>

      <div className='flex justify-center border-b border-solid py-4'>
        <Calendar
          mode='single'
          locale={locale}
          selected={selectedDay}
          onSelect={handleDaySelect}
          disabled={{ before: addDays(new Date(), 0) }}
          styles={calendarStyles}
        />
      </div>

      {selectedDay && (
        <div className='flex scrollbar-none gap-3 overflow-x-auto border-b border-solid p-5'>
          {availableTimes.length > 0 ? (
            availableTimes.map(time => (
              <Button
                key={time}
                variant={selectedTime === time ? 'default' : 'outline'}
                className='rounded-full'
                onClick={() => setSelectedTime(time)}>
                {time}
              </Button>
            ))
          ) : (
            <p className='w-full text-center text-sm text-gray-400'>
              Nenhum horário disponível para este dia.
            </p>
          )}
        </div>
      )}

      {selectedDate && (
        <div className='p-5'>
          <BookingSummary
            serviceName={service.name}
            price={service.price}
            date={selectedDate}
            barbershopName={barbershopName}
          />
        </div>
      )}

      <SheetFooter className='text-px-5'>
        <Button disabled={!selectedDate} onClick={handleCreateBooking}>
          Confirmar
        </Button>
      </SheetFooter>
    </SheetContent>
  );
};

export default BookingSheet;
