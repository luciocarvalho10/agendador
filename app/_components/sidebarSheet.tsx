'use client';

import {
  CalendarIcon,
  HomeIcon,
  LogInIcon,
  LogOutIcon,
  MenuIcon,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';
import { ReactNode } from 'react';

import { quickSearchOptions } from '../_lib/barbershopSearch';
import SignInDialog from './signInDialog';
import { Avatar, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Dialog, DialogTrigger } from './ui/dialog';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet';

const NavLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <SheetClose
    nativeButton={false}
    render={
      <Button
        className='justify-start gap-2'
        variant='ghost'
        nativeButton={false}
        render={<Link href={href} />}
      />
    }>
    {children}
  </SheetClose>
);

const SidebarSheet = ({ className }: { className?: string }) => {
  const { data } = useSession();
  const user = data?.user;

  return (
    <Sheet>
      <SheetTrigger
        render={<Button size='icon' variant='outline' className={className} />}>
        <MenuIcon />
      </SheetTrigger>

      <SheetContent className='overflow-y-auto'>
        <SheetHeader>
          <SheetTitle className='text-left'>Menu</SheetTitle>
        </SheetHeader>

        <div
          className={`flex items-center ${user ? '' : 'justify-between'} gap-3 border-b border-solid p-5 pt-0`}>
          {user ? (
            <>
              <Avatar>
                <AvatarImage src={user.image ?? undefined} />
              </Avatar>

              <div>
                <p className='font-bold'>{user.name}</p>
                <p className='text-xs'>{user.email}</p>
              </div>
            </>
          ) : (
            <>
              <h2 className='font-bold'>Olá, faça seu login!</h2>

              <Dialog>
                <DialogTrigger render={<Button size='icon' />}>
                  <LogInIcon />
                </DialogTrigger>
                <SignInDialog />
              </Dialog>
            </>
          )}
        </div>

        <div className='flex flex-col gap-2 border-b border-solid p-5 pt-0'>
          <NavLink href='/'>
            <HomeIcon size={18} />
            Início
          </NavLink>

          <NavLink href='/bookings'>
            <CalendarIcon size={18} />
            Agendamentos
          </NavLink>
        </div>

        <div className='flex flex-col gap-2 border-b border-solid p-5 pt-0'>
          {quickSearchOptions.map(option => (
            <NavLink key={option.title} href={option.href}>
              <Image
                src={option.imageUrl}
                height={18}
                width={18}
                alt={option.title}
              />
              {option.title}
            </NavLink>
          ))}
        </div>

        {user && (
          <div className='flex flex-col gap-2 p-5 pt-0'>
            <Button
              className='justify-start gap-2'
              variant='ghost'
              onClick={() => signOut()}>
              <LogOutIcon size={18} />
              Sair da Conta
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default SidebarSheet;
