import React from 'react';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { AppHeader } from '../../../components/AppHeader/AppHeader';
import { ActionCard } from '../../../components/ActionCard/ActionCard';
import { StatCard } from '../../../components/StatCard/StatCard';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import { StatusBadge } from '../../../components/StatusBadge/StatusBadge';
import { formatCurrency } from '../../../utils/formatCurrency';
import { useAppStore } from '../../../store/appStore';
import { tokens } from '../../../app/tokens';

export const CommerceDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, shipments } = useAppStore();

  const pendingShipments = shipments.filter(s => s.status === 'pending');

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <AppHeader 
        title={`Olá, ${currentUser?.name || 'Mercado Central'}!`} 
        subtitle="Painel do Comércio"
        profile="commerce"
      />

      <PageContainer sx={{ flexGrow: 1, py: 3, pb: 10 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 4 }}>
          <StatCard label="Entregas Hoje" value="23" profile="commerce" />
          <StatCard label="Taxa Média" value="4.8" profile="commerce" />
          <Box sx={{ gridColumn: 'span 2' }}>
            <StatCard label="Faturado Hoje" value={formatCurrency(320)} profile="commerce" />
          </Box>
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Ações Rápidas</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
          <ActionCard title="Criar Envio" description="Novo pacote" profile="commerce" onClick={() => navigate('/commerce/create-shipment')} />
          <ActionCard title="Histórico" description="Todas entregas" profile="commerce" onClick={() => navigate('/commerce/history')} />
          <ActionCard title="Relatórios" description="Desempenho" profile="commerce" onClick={() => navigate('/commerce/reports')} />
          <ActionCard title="Coleta em Lote" description="Múltiplos pacotes" profile="commerce" onClick={() => navigate('/commerce/batch-pickup')} />
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Entregas Pendentes</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {pendingShipments.length === 0 ? (
            <Typography variant="body2" color="text.secondary">Nenhuma entrega pendente.</Typography>
          ) : (
            pendingShipments.map(s => (
              <SectionCard key={s.id}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>{s.id}</Typography>
                  <StatusBadge status={s.status} />
                </Box>
                <Typography variant="body2">Destinatário: {s.recipientName}</Typography>
                <Typography variant="body2" color="text.secondary">Bairro: {s.district} ({s.region})</Typography>
                <Typography variant="body2" sx={{ mt: 1, fontWeight: 'bold', color: tokens.colors.commerce }}>
                  {formatCurrency(s.estimatedCost)}
                </Typography>
              </SectionCard>
            ))
          )}
        </Box>
      </PageContainer>
    </Box>
  );
};
