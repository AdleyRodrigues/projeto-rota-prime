import React from 'react';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import { StatusBadge } from '../../../components/StatusBadge/StatusBadge';
import { PrimaryButton } from '../../../components/PrimaryButton/PrimaryButton';
import { formatCurrency } from '../../../utils/formatCurrency';
import type { Delivery } from '../../../types';
import { tokens } from '../../../app/tokens';

interface DeliveryCardProps {
  delivery: Delivery;
}

export const DeliveryCard: React.FC<DeliveryCardProps> = ({ delivery }) => {
  const navigate = useNavigate();

  return (
    <SectionCard>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
          {delivery.id}
        </Typography>
        <StatusBadge status={delivery.status} />
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
        <Box>
          <Typography variant="caption" color="text.secondary">Coleta:</Typography>
          <Typography variant="body2">{delivery.pickupAddress}</Typography>
        </Box>
        <Box>
          <Typography variant="caption" color="text.secondary">Entrega:</Typography>
          <Typography variant="body2">{delivery.deliveryAddress}</Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2, pt: 2, borderTop: `1px solid ${tokens.colors.background}` }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
          {formatCurrency(delivery.estimatedPrice)}
        </Typography>
        <PrimaryButton 
          variant="outlined" 
          size="small" 
          profile="customer"
          onClick={() => navigate(`/customer/tracking/${delivery.id.replace('#', '')}`)}
        >
          Rastrear
        </PrimaryButton>
      </Box>
    </SectionCard>
  );
};
