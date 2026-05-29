import React from 'react';
import { Box, Typography } from '@mui/material';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import { PrimaryButton } from '../../../components/PrimaryButton/PrimaryButton';
import type { PrimePoint } from '../../../types';

interface PrimePointCardProps {
  point: PrimePoint;
  onMapClick: () => void;
  onSelectClick: () => void;
}

export const PrimePointCard: React.FC<PrimePointCardProps> = ({ point, onMapClick, onSelectClick }) => {
  return (
    <SectionCard>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>{point.name}</Typography>
          <Typography variant="body2" color="text.secondary">{point.category}</Typography>
        </Box>
        <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
          ⭐ {point.rating.toFixed(1)}
        </Typography>
      </Box>

      <Box sx={{ mb: 2 }}>
        <Typography variant="body2">{point.address}</Typography>
        <Typography variant="body2" color="text.secondary">Região: {point.region}</Typography>
        <Typography variant="body2" color="text.secondary">Horário: {point.openingHours}</Typography>
        <Typography variant="body2" color="text.secondary">Distância: {point.distance}</Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 2 }}>
        <PrimaryButton variant="outlined" size="small" onClick={onMapClick} sx={{ flex: 1 }}>
          Ver no Mapa
        </PrimaryButton>
        <PrimaryButton size="small" onClick={onSelectClick} sx={{ flex: 1 }}>
          Usar Destino
        </PrimaryButton>
      </Box>
    </SectionCard>
  );
};
