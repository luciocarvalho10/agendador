import { Trash2Icon } from 'lucide-react';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './ui/alert-dialog';
import { Button } from './ui/button';

interface BookingItemSheetCancelProps {
  handleCancelBooking: () => Promise<void>;
}

const BookingItemSheetCancel = ({
  handleCancelBooking,
}: BookingItemSheetCancelProps) => (
  <AlertDialog>
    <AlertDialogTrigger
      nativeButton
      render={
        <Button variant='destructive' className='flex-1'>
          Cancelar reserva
        </Button>
      }
    />
    <AlertDialogContent size='sm'>
      <AlertDialogHeader>
        <AlertDialogMedia className='bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive'>
          <Trash2Icon />
        </AlertDialogMedia>
        <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
        <AlertDialogDescription>
          <span>Isto irá cancelar permanentemente a reserva.</span>
          <br />
          <span>Esta ação é irreversível!</span>
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel variant='outline'>Voltar</AlertDialogCancel>
        <AlertDialogAction variant='destructive' onClick={handleCancelBooking}>
          Cancelar
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);

export default BookingItemSheetCancel;
