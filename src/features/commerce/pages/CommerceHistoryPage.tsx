import React, { useState } from 'react';
import { Box, Typography, TextField, Chip, Snackbar, Alert } from '@mui/material';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { BackHeader } from '../../../components/BackHeader/BackHeader';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import { StatusBadge } from '../../../components/StatusBadge/StatusBadge';
import { StatCard } from '../../../components/StatCard/StatCard';
import { PrimaryButton } from '../../../components/PrimaryButton/PrimaryButton';
import { formatCurrency } from '../../../utils/formatCurrency';
import { formatDate } from '../../../utils/formatDate';
import { useAppStore } from '../../../store/appStore';
import type { DeliveryStatus } from '../../../types';
import { tokens } from '../../../app/tokens';

export const CommerceHistoryPage: React.FC = () => {
  const { shipments } = useAppStore();
  const [filter, setFilter] = useState<'all' | DeliveryStatus>('all');
  const [search, setSearch] = useState('');
  const [msg, setMsg] = useState('');

  const filtered = shipments.filter(s => {
    if (filter !== 'all' && s.status !== filter) return false;
    if (search && !s.recipientName.toLowerCase().includes(search.toLowerCase()) && !s.id.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const totalValue = filtered.reduce((acc, s) => acc + s.estimatedCost, 0);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <BackHeader title="Histórico" subtitle="Todas as entregas" profile="commerce" />

      <PageContainer sx={{ flexGrow: 1, py: 3, pb: 10 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 3 }}>
          <StatCard label="Total de Entregas" value={filtered.length.toString()} profile="commerce" />
          <StatCard label="Valor Total" value={formatCurrency(totalValue)} profile="commerce" />
        </Box>

        <TextField 
          label="Buscar por ID ou Nome" 
          fullWidth 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ mb: 2 }}
        />

        <Box sx={{ display: 'flex', gap: 1, overflowX: 'auto', pb: 2, mb: 2 }}>
          <Chip label="Todas" onClick={() => setFilter('all')} color={filter === 'all' ? 'primary' : 'default'} sx={{ bgcolor: filter === 'all' ? tokens.colors.commerce : undefined }} />
          <Chip label="Entregues" onClick={() => setFilter('delivered')} color={filter === 'delivered' ? 'primary' : 'default'} sx={{ bgcolor: filter === 'delivered' ? tokens.colors.commerce : undefined }} />
          <Chip label="Em Rota" onClick={() => setFilter('in_route')} color={filter === 'in_route' ? 'primary' : 'default'} sx={{ bgcolor: filter === 'in_route' ? tokens.colors.commerce : undefined }} />
          <Chip label="Pendentes" onClick={() => setFilter('pending')} color={filter === 'pending' ? 'primary' : 'default'} sx={{ bgcolor: filter === 'pending' ? tokens.colors.commerce : undefined }} />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {filtered.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>Nenhum envio encontrado.</Typography>
          ) : (
            filtered.map(s => (
              <SectionCard 
                key={s.id}
                onClick={() => setMsg('Detalhes completos indisponíveis nesta versão demonstrativa.')}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>{s.id}</Typography>
                  <StatusBadge status={s.status} />
                </Box>
                <Typography variant="caption" color="text.secondary">{formatDate(s.createdAt)}</Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>Destinatário: {s.recipientName}</Typography>
                <Typography variant="body2" sx={{ mt: 1, fontWeight: 'bold', color: tokens.colors.commerce }}>
                  {formatCurrency(s.estimatedCost)}
                </Typography>
              </SectionCard>
            ))
          )}
        </Box>

        <Box sx={{ mt: 4 }}>
          <PrimaryButton variant="outlined" profile="commerce" onClick={() => setMsg('Exportação indisponível nesta versão demonstrativa.')}>
            Exportar
          </PrimaryButton>
        </Box>
      </PageContainer>

      <Snackbar open={!!msg} autoHideDuration={3000} onClose={() => setMsg('')}>
        <Alert severity="info" onClose={() => setMsg('')}>{msg}</Alert>
      </Snackbar>
    </Box>
  );
};
