import React, { useState } from 'react';
import { Box, Typography, Snackbar, Alert } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { BackHeader } from '../../../components/BackHeader/BackHeader';
import { StatCard } from '../../../components/StatCard/StatCard';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import { PrimaryButton } from '../../../components/PrimaryButton/PrimaryButton';
import { StatusBadge } from '../../../components/StatusBadge/StatusBadge';
import { formatCurrency } from '../../../utils/formatCurrency';
import { formatDate } from '../../../utils/formatDate';
import { useAppStore } from '../../../store/appStore';
import { tokens } from '../../../app/tokens';

const mockChartData = [
  { day: 'Seg', valor: 65 },
  { day: 'Ter', valor: 82 },
  { day: 'Qua', valor: 55 },
  { day: 'Qui', valor: 90 },
  { day: 'Sex', valor: 110 },
  { day: 'Sáb', valor: 54 },
  { day: 'Dom', valor: 0 },
];

export const EarningsPage: React.FC = () => {
  const { earnings } = useAppStore();
  const [msg, setMsg] = useState('');

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <BackHeader title="Meus Ganhos" subtitle="Histórico financeiro" profile="courier" />

      <PageContainer sx={{ flexGrow: 1, py: 3, pb: 10 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 4 }}>
          <StatCard label="Hoje" value={formatCurrency(71.5)} profile="courier" />
          <StatCard label="Esta Semana" value={formatCurrency(456)} profile="courier" />
          <Box sx={{ gridColumn: 'span 2' }}>
            <StatCard label="Este Mês" value={formatCurrency(1842.5)} profile="courier" />
          </Box>
        </Box>

        <SectionCard title="Ganhos da Semana">
          <Box sx={{ height: 180, mt: 2 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockChartData}>
                <XAxis dataKey="day" stroke={tokens.colors.text.secondary} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={tokens.colors.text.secondary} fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: tokens.colors.background }} formatter={(val: any) => formatCurrency(Number(val))} />
                <Bar dataKey="valor" fill={tokens.colors.courier} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </SectionCard>

        <SectionCard sx={{ mt: 3, bgcolor: tokens.colors.background }}>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">Saldo Disponível</Typography>
            <Typography variant="h4" sx={{ fontWeight: 'bold', color: tokens.colors.courier, my: 1 }}>
              {formatCurrency(456)}
            </Typography>
            <PrimaryButton profile="courier" onClick={() => setMsg('Saque indisponível nesta versão demonstrativa.')}>
              Solicitar Saque via PIX
            </PrimaryButton>
          </Box>
        </SectionCard>

        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, mt: 4 }}>Transações Recentes</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {earnings.map(earning => (
            <SectionCard key={earning.id}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" color="text.secondary">{formatDate(earning.date)}</Typography>
                <StatusBadge status={earning.status === 'paid' ? 'delivered' : 'pending'} />
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2">{earning.deliveriesCount} entregas completadas</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>{formatCurrency(earning.amount)}</Typography>
              </Box>
            </SectionCard>
          ))}
        </Box>
      </PageContainer>

      <Snackbar open={!!msg} autoHideDuration={3000} onClose={() => setMsg('')}>
        <Alert severity="info" onClose={() => setMsg('')}>{msg}</Alert>
      </Snackbar>
    </Box>
  );
};
