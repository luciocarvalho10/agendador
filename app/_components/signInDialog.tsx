'use client';

import Image from 'next/image';
import { signIn } from 'next-auth/react';

import { Button } from './ui/button';
import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

const SignInDialog = () => (
  <DialogContent className='w-[98%] text-center'>
    <DialogHeader>
      <DialogTitle>Faça seu login na plataforma</DialogTitle>

      <DialogDescription>
        Conecte-se usando sua conta do Google
      </DialogDescription>
    </DialogHeader>

    <Button
      variant='outline'
      className='gap-2 font-bold'
      onClick={() => signIn('google')}>
      <Image
        alt='Fazer login com Google'
        src='/google.svg'
        width={18}
        height={18}
      />
      Google
    </Button>
  </DialogContent>
);

export default SignInDialog;
