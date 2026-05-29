import React from 'react';
import { Box, Typography } from '@mui/material';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import type { PrimePoint } from '../../../types';

interface AdminPrimePointCardProps {
  point: PrimePoint;
}

export const AdminPrimePointCard: React.FC<AdminPrimePointCardProps> = ({ point }) => {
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
      </Box>
    </SectionCard>
  );
};
