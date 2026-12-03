import Image from 'next/image';
import Link from 'next/link';

import SidebarSheet from './sidebarSheet';
import { Card, CardContent } from './ui/card';

const Header = () => (
  <Card>
    <CardContent className='flex flex-row items-center justify-between p-5'>
      <Link href='/'>
        <Image src='/logo.png' alt='Agendador' height={18} width={120} />
      </Link>

      <SidebarSheet />
    </CardContent>
  </Card>
);

export default Header;
