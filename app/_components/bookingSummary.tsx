import { formatDate, formatPrice } from '../_lib/format';
import { Card, CardContent } from './ui/card';

interface BookingSummaryProps {
  serviceName: string;
  price: number;
  date: Date;
  barbershopName: string;
  className?: string;
}

const Row = ({ label, value }: { label: string; value: string }) => (
  <div className='flex items-center justify-between'>
    <h2 className='text-sm text-gray-400'>{label}</h2>
    <p className='text-sm'>{value}</p>
  </div>
);

const BookingSummary = ({
  serviceName,
  price,
  date,
  barbershopName,
  className,
}: BookingSummaryProps) => (
  <Card className={className}>
    <CardContent className='space-y-3'>
      <div className='flex items-center justify-between'>
        <h2 className='font-bold'>{serviceName}</h2>
        <p className='text-sm font-bold'>{formatPrice(price)}</p>
      </div>

      <Row label='Data' value={formatDate(date, "d 'de' MMMM")} />
      <Row label='Horário' value={formatDate(date, 'HH:mm')} />
      <Row label='Barbearia' value={barbershopName} />
    </CardContent>
  </Card>
);

export default BookingSummary;
