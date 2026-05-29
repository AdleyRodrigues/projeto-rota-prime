import React from 'react';
import { Chip } from '@mui/material';

export type DeliveryStatus = 'pending' | 'collected' | 'in_route' | 'nearby' | 'delivered' | 'canceled' | 'completed';

export interface StatusBadgeProps {
  status: DeliveryStatus;
}

const statusConfig: Record<DeliveryStatus, { label: string; color: "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning" }> = {
  pending: { label: 'Pendente', color: 'warning' },
  collected: { label: 'Coletado', color: 'info' },
  in_route: { label: 'Em Rota', color: 'primary' },
  nearby: { label: 'Próximo', color: 'primary' },
  delivered: { label: 'Entregue', color: 'success' },
  completed: { label: 'Concluído', color: 'success' },
  canceled: { label: 'Cancelado', color: 'error' },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config = statusConfig[status] || { label: status, color: 'default' };

  return (
    <Chip
      label={config.label}
      color={config.color}
      size="small"
    />
  );
};
