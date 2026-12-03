import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export const locale = ptBR;

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export const formatPrice = (price: number) => currency.format(price);

export const formatDate = (date: Date, pattern: string) =>
  format(date, pattern, { locale });
