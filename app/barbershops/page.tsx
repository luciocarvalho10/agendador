import BarbershopItem from '@/app/_components/barbershopItem';
import Header from '@/app/_components/header';
import SearchBar from '@/app/_components/searchBar';
import SectionName from '@/app/_components/sectionName';
import {
  barbershopSearchWhere,
  parseBarbershopSearch,
} from '@/app/_lib/barbershopSearch';
import { db } from '@/app/_lib/prisma';

const BarbershopsPage = async ({ searchParams }: PageProps<'/barbershops'>) => {
  const search = parseBarbershopSearch(await searchParams);
  const barbershops = await db.barbershop.findMany({
    where: barbershopSearchWhere(search),
  });

  return (
    <div>
      <Header />
      <div className='my-6 px-5'>
        <SearchBar />
      </div>
      <div className='px-5'>
        <SectionName
          title={`Resultados para "${search.title || search.service}"`}
        />

        <div className='grid grid-cols-2 gap-4'>
          {barbershops.map(barbershop => (
            <BarbershopItem key={barbershop.id} barbershop={barbershop} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BarbershopsPage;
