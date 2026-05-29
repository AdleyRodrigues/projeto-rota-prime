import React, { useState } from 'react';
import { Box, Snackbar, Alert } from '@mui/material';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { BackHeader } from '../../../components/BackHeader/BackHeader';
import { StatCard } from '../../../components/StatCard/StatCard';
import { PrimaryButton } from '../../../components/PrimaryButton/PrimaryButton';
import { AdminPrimePointCard } from '../components/AdminPrimePointCard';
import { useAppStore } from '../../../store/appStore';

export const AdminPrimePointsPage: React.FC = () => {
  const { primePoints } = useAppStore();
  const [msg, setMsg] = useState('');

  const regionsCovered = new Set(primePoints.map(p => p.region)).size;
  const bestRating = Math.max(...primePoints.map(p => p.rating));

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <BackHeader title="Pontos Prime" subtitle="Mini centros de coleta e retirada" profile="admin" />

      <PageContainer sx={{ flexGrow: 1, py: 3, pb: 10 }}>
        
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 4 }}>
          <Box sx={{ gridColumn: 'span 2' }}>
            <StatCard label="Total de Pontos" value={primePoints.length.toString()} profile="admin" />
          </Box>
          <StatCard label="Regiões Cobertas" value={regionsCovered.toString()} profile="admin" />
          <StatCard label="Melhor Avaliação" value={bestRating.toFixed(1)} profile="admin" />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
          {primePoints.map(point => (
            <AdminPrimePointCard key={point.id} point={point} />
          ))}
        </Box>

        <PrimaryButton profile="admin" onClick={() => setMsg('Cadastro de Ponto Prime indisponível nesta versão demonstrativa.')}>
          Novo Ponto Prime
        </PrimaryButton>
      </PageContainer>

      <Snackbar open={!!msg} autoHideDuration={3000} onClose={() => setMsg('')}>
        <Alert severity="info" onClose={() => setMsg('')}>{msg}</Alert>
      </Snackbar>
    </Box>
  );
};
