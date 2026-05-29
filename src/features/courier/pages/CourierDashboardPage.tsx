import React, { useState } from 'react';
import { Box, Typography, Snackbar, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { AppHeader } from '../../../components/AppHeader/AppHeader';
import { ActionCard } from '../../../components/ActionCard/ActionCard';
import { StatCard } from '../../../components/StatCard/StatCard';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import { PrimaryButton } from '../../../components/PrimaryButton/PrimaryButton';
import { formatCurrency } from '../../../utils/formatCurrency';
import { useAppStore } from '../../../store/appStore';
import { tokens } from '../../../app/tokens';

export const CourierDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, courierRoute } = useAppStore();
  const [msg, setMsg] = useState('');

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <AppHeader 
        title={`Bom dia, ${currentUser?.name || 'Ana'}!`} 
        subtitle="Hoje você tem:"
        profile="courier"
      />

      <PageContainer sx={{ flexGrow: 1, py: 3, pb: 10 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 4 }}>
          <StatCard label="Entregas Agrupadas" value="7" profile="courier" />
          <StatCard label="Sua Avaliação" value="5.0" profile="courier" />
          <Box sx={{ gridColumn: 'span 2' }}>
            <StatCard label="Ganho Estimado Hoje" value={formatCurrency(71.5)} profile="courier" />
          </Box>
        </Box>

        <SectionCard sx={{ bgcolor: tokens.colors.background }}>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Rota Otimizada Pronta</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Economia de 35% no tempo de percurso
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
              <PrimaryButton profile="courier" onClick={() => navigate('/courier/route')}>Iniciar Rota</PrimaryButton>
              <PrimaryButton profile="courier" variant="outlined" onClick={() => setMsg('Mapa indisponível nesta versão demonstrativa')}>Ver Mapa</PrimaryButton>
            </Box>
          </Box>
        </SectionCard>

        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, mt: 4 }}>Atalhos</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
          <ActionCard title="Meus Ganhos" description="Histórico financeiro" profile="courier" onClick={() => navigate('/courier/earnings')} />
          <ActionCard title="Avaliações" description="Feedback dos clientes" profile="courier" onClick={() => navigate('/courier/reviews')} />
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Suas Entregas de Hoje</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {courierRoute?.stops.map(stop => (
            <SectionCard key={stop.id}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>{stop.deliveryId}</Typography>
                <Typography variant="caption" sx={{ fontWeight: 'bold', color: tokens.colors.courier }}>
                  Ordem: {stop.order}
                </Typography>
              </Box>
              <Typography variant="body2">{stop.address}</Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                <Typography variant="caption" color="text.secondary">{stop.distance}</Typography>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{formatCurrency(stop.price)}</Typography>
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
