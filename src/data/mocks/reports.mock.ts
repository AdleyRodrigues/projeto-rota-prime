import type { ReportMetric } from '../../types';

export const reportsMock: ReportMetric[] = [
  {
    id: 'rep-1',
    label: 'Faturamento Diário',
    value: 'R$ 450,00',
    variation: '+12%',
  },
  {
    id: 'rep-2',
    label: 'Entregas Hoje',
    value: 15,
    variation: '+5%',
  },
  {
    id: 'rep-3',
    label: 'Ticket Médio',
    value: 'R$ 30,00',
    variation: '-2%',
  }
];
