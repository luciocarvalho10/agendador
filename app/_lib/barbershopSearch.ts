import type { Prisma } from '@/prisma/generated/prisma/client';

export interface BarbershopSearch {
  title?: string;
  service?: string;
}

export const barbershopSearchHref = (search: BarbershopSearch) => {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(search))
    if (value) params.set(key, value);

  return `/barbershops?${params}`;
};

const firstValue = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export const parseBarbershopSearch = (
  params: Record<string, string | string[] | undefined>,
): BarbershopSearch => ({
  title: firstValue(params.title),
  service: firstValue(params.service),
});

export const barbershopSearchWhere = ({
  title,
  service,
}: BarbershopSearch): Prisma.BarbershopWhereInput => {
  const filters: Prisma.BarbershopWhereInput[] = [];

  if (title) filters.push({ name: { contains: title, mode: 'insensitive' } });
  if (service)
    filters.push({
      services: { some: { name: { contains: service, mode: 'insensitive' } } },
    });

  return filters.length ? { OR: filters } : {};
};

export const quickSearchOptions = [
  { imageUrl: '/cabelo.svg', title: 'Cabelo' },
  { imageUrl: '/barba.svg', title: 'Barba' },
  { imageUrl: '/hidratacao.svg', title: 'Hidratação' },
  { imageUrl: '/acabamento.svg', title: 'Acabamento' },
  { imageUrl: '/massagem.svg', title: 'Massagem' },
  { imageUrl: '/sobrancelha.svg', title: 'Sobrancelha' },
].map(option => ({
  ...option,
  href: barbershopSearchHref({ service: option.title }),
}));
