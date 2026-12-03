'use client';

import { SmartphoneIcon } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from './ui/button';

interface PhoneItemProps {
  phone: string;
}

const PhoneItem = ({ phone }: PhoneItemProps) => {
  const handleCopyToClipboard = () =>
    navigator.clipboard
      .writeText(phone)
      .then(() => toast.success('Telefone copiado com sucesso!'))
      .catch(() => toast.error('Não foi possível copiar o telefone.'));

  return (
    <div className='flex justify-between'>
      <div className='flex items-center gap-2'>
        <SmartphoneIcon />
        <div className='text-sm'>{phone}</div>
      </div>

      <Button variant='outline' onClick={handleCopyToClipboard}>
        Copiar
      </Button>
    </div>
  );
};

export default PhoneItem;
