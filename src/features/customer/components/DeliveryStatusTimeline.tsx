import React from 'react';
import { Box, Typography } from '@mui/material';
import type { DeliveryStatus } from '../../../types';
import { tokens } from '../../../app/tokens';

interface DeliveryStatusTimelineProps {
  status: DeliveryStatus;
}

const statusOrder: DeliveryStatus[] = ['pending', 'collected', 'in_route', 'nearby', 'delivered'];
const statusLabels: Record<DeliveryStatus, string> = {
  pending: 'Aguardando',
  collected: 'Coletado',
  in_route: 'Em rota',
  nearby: 'A 1km',
  delivered: 'Entregue',
  canceled: 'Cancelado',
};

export const DeliveryStatusTimeline: React.FC<DeliveryStatusTimelineProps> = ({ status }) => {
  if (status === 'canceled') {
    return (
      <Box sx={{ textAlign: 'center', p: 2 }}>
        <Typography sx={{ fontWeight: 'bold', color: 'error.main' }}>Entrega Cancelada</Typography>
      </Box>
    );
  }

  const currentIndex = statusOrder.indexOf(status);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {statusOrder.map((s, index) => {
        const isActive = index <= currentIndex;
        const isLast = index === statusOrder.length - 1;

        return (
          <Box key={s} sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Box 
                sx={{ 
                  width: 16, 
                  height: 16, 
                  borderRadius: '50%', 
                  backgroundColor: isActive ? tokens.colors.customer : '#ccc',
                  mt: 0.5
                }} 
              />
              {!isLast && (
                <Box 
                  sx={{ 
                    width: 2, 
                    height: 30, 
                    backgroundColor: index < currentIndex ? tokens.colors.customer : '#eee',
                    my: 0.5
                  }} 
                />
              )}
            </Box>
            <Typography 
              variant="body1" 
              sx={{ 
                fontWeight: isActive ? 'bold' : 'normal',
                color: isActive ? 'text.primary' : 'text.secondary'
              }}
            >
              {statusLabels[s]}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
};
