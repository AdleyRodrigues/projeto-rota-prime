import React, { useState } from 'react';
import { Box, Typography, Snackbar, Alert } from '@mui/material';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { BackHeader } from '../../../components/BackHeader/BackHeader';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import { PrimePointCard } from '../components/PrimePointCard';
import { useAppStore } from '../../../store/appStore';

export const PrimePointsPage: React.FC = () => {
  const { primePoints, selectPrimePoint } = useAppStore();
  const [msg, setMsg] = useState('');

  const handleMapClick = () => {
    setMsg('Mapa indisponível nesta versão demonstrativa');
  };

  const handleSelectClick = (point: any) => {
    selectPrimePoint(point);
    setMsg('Destino selecionado');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <BackHeader title="Pontos Prime" subtitle="Locais de coleta e retirada" profile="customer" />

      <PageContainer sx={{ flexGrow: 1, py: 3, pb: 10 }}>
        <SectionCard sx={{ mb: 3 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
            O que são Pontos Prime?
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Comércios parceiros onde você pode deixar ou retirar suas encomendas com segurança e praticidade.
          </Typography>
        </SectionCard>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {primePoints.map(point => (
            <PrimePointCard 
              key={point.id} 
              point={point} 
              onMapClick={handleMapClick}
              onSelectClick={() => handleSelectClick(point)}
            />
          ))}
        </Box>
      </PageContainer>

      <Snackbar open={!!msg} autoHideDuration={3000} onClose={() => setMsg('')}>
        <Alert severity="info" onClose={() => setMsg('')}>{msg}</Alert>
      </Snackbar>
    </Box>
  );
};
