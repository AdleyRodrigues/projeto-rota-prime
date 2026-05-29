import React, { useState } from 'react';
import { Box, Typography, Chip, Snackbar, Alert } from '@mui/material';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { BackHeader } from '../../../components/BackHeader/BackHeader';
import { StatCard } from '../../../components/StatCard/StatCard';
import { AdminDeliveryCard } from '../components/AdminDeliveryCard';
import { useAppStore } from '../../../store/appStore';
import type { DeliveryStatus, Delivery, Shipment } from '../../../types';
import { tokens } from '../../../app/tokens';

export const AdminDeliveriesPage: React.FC = () => {
  const { deliveries, shipments } = useAppStore();
  const [filter, setFilter] = useState<'all' | DeliveryStatus>('all');
  const [msg, setMsg] = useState('');

  const allItems: Array<{ data: Delivery | Shipment; type: 'delivery' | 'shipment' }> = [
    ...deliveries.map(d => ({ data: d, type: 'delivery' as const })),
    ...shipments.map(s => ({ data: s, type: 'shipment' as const })),
  ];

  const filtered = allItems.filter(item => {
    if (filter !== 'all' && item.data.status !== filter) return false;
    return true;
  });

  const activeCount = allItems.filter(i => i.data.status === 'in_route' || i.data.status === 'collected').length;
  const completedCount = allItems.filter(i => i.data.status === 'delivered').length;
  const canceledCount = allItems.filter(i => i.data.status === 'canceled').length;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <BackHeader title="Entregas" subtitle="Monitoramento geral" profile="admin" />

      <PageContainer sx={{ flexGrow: 1, py: 3, pb: 10 }}>
        
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 3 }}>
          <StatCard label="Total" value={allItems.length.toString()} profile="admin" />
          <StatCard label="Ativas" value={activeCount.toString()} profile="admin" />
          <StatCard label="Concluídas" value={completedCount.toString()} profile="admin" />
          <StatCard label="Canceladas" value={canceledCount.toString()} profile="admin" />
        </Box>

        <Box sx={{ display: 'flex', gap: 1, overflowX: 'auto', pb: 2, mb: 2 }}>
          <Chip label="Todas" onClick={() => setFilter('all')} color={filter === 'all' ? 'primary' : 'default'} sx={{ bgcolor: filter === 'all' ? tokens.colors.admin : undefined }} />
          <Chip label="Pendentes" onClick={() => setFilter('pending')} color={filter === 'pending' ? 'primary' : 'default'} sx={{ bgcolor: filter === 'pending' ? tokens.colors.admin : undefined }} />
          <Chip label="Em Rota" onClick={() => setFilter('in_route')} color={filter === 'in_route' ? 'primary' : 'default'} sx={{ bgcolor: filter === 'in_route' ? tokens.colors.admin : undefined }} />
          <Chip label="Entregues" onClick={() => setFilter('delivered')} color={filter === 'delivered' ? 'primary' : 'default'} sx={{ bgcolor: filter === 'delivered' ? tokens.colors.admin : undefined }} />
          <Chip label="Canceladas" onClick={() => setFilter('canceled')} color={filter === 'canceled' ? 'primary' : 'default'} sx={{ bgcolor: filter === 'canceled' ? tokens.colors.admin : undefined }} />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {filtered.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>Nenhuma entrega encontrada.</Typography>
          ) : (
            filtered.map(item => (
              <AdminDeliveryCard 
                key={item.data.id} 
                delivery={item.data} 
                type={item.type} 
                onClick={() => setMsg('Detalhes completos indisponíveis nesta versão demonstrativa.')}
              />
            ))
          )}
        </Box>

      </PageContainer>

      <Snackbar open={!!msg} autoHideDuration={3000} onClose={() => setMsg('')}>
        <Alert severity="info" onClose={() => setMsg('')}>{msg}</Alert>
      </Snackbar>
    </Box>
  );
};
