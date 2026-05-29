import React from 'react';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { AppHeader } from '../../../components/AppHeader/AppHeader';
import { ActionCard } from '../../../components/ActionCard/ActionCard';
import { StatCard } from '../../../components/StatCard/StatCard';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import { formatCurrency } from '../../../utils/formatCurrency';
import { useAppStore } from '../../../store/appStore';
import { usersMock } from '../../../data/mocks/users.mock'; // Vamos usar direto dos mocks para simplificar o admin total users

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { deliveries, shipments, adminMetrics } = useAppStore();

  const totalUsers = usersMock.length;

  const allDeliveriesCount = deliveries.length + shipments.length;
  const activeDeliveriesCount = deliveries.filter(d => d.status === 'in_route' || d.status === 'collected').length +
                                shipments.filter(s => s.status === 'pending').length;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <AppHeader title="Painel Administrativo" subtitle="Visão geral da operação" profile="admin" />

      <PageContainer sx={{ flexGrow: 1, py: 3, pb: 10 }}>
        
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 4 }}>
          <StatCard label="Total de usuários" value={totalUsers.toString()} profile="admin" />
          <StatCard label="Entregas totais" value={allDeliveriesCount.toString()} profile="admin" />
          <StatCard label="Receita mensal" value={formatCurrency(adminMetrics?.monthlyRevenue || 0)} profile="admin" />
          <StatCard label="Avaliação média" value={(adminMetrics?.averageRating || 0).toFixed(1)} profile="admin" />
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Ações rápidas</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
          <ActionCard title="Usuários" description="Gerenciar clientes, comércios e entregadores" profile="admin" onClick={() => navigate('/admin/users')} />
          <ActionCard title="Entregas" description="Monitoramento geral" profile="admin" onClick={() => navigate('/admin/deliveries')} />
          <ActionCard title="Pontos Prime" description="Mini centros de coleta" profile="admin" onClick={() => navigate('/admin/prime-points')} />
        </Box>

        <SectionCard title="Resumo Operacional">
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2">Entregas ativas</Typography>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{activeDeliveriesCount}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2">Regiões atendidas</Typography>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>4</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2">Pontos Prime ativos</Typography>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>4</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2">Rotas agrupadas</Typography>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>1</Typography>
            </Box>
          </Box>
        </SectionCard>
      </PageContainer>
    </Box>
  );
};
