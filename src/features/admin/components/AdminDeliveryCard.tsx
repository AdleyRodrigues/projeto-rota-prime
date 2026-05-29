import React from 'react';
import { Box, Typography } from '@mui/material';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import { StatusBadge } from '../../../components/StatusBadge/StatusBadge';
import { formatCurrency } from '../../../utils/formatCurrency';
import type { Delivery, Shipment } from '../../../types';

interface AdminDeliveryCardProps {
  delivery: Delivery | Shipment;
  type: 'delivery' | 'shipment';
  onClick?: () => void;
}

export const AdminDeliveryCard: React.FC<AdminDeliveryCardProps> = ({ delivery, type, onClick }) => {
  const isShipment = type === 'shipment';
  const price = isShipment ? (delivery as Shipment).estimatedCost : (delivery as Delivery).estimatedPrice;
  const clientName = isShipment ? (delivery as Shipment).recipientName : (delivery as Delivery).customerName;
  const region = isShipment ? (delivery as Shipment).region : (delivery as Delivery).region;

  return (
    <SectionCard onClick={onClick}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>{delivery.id}</Typography>
        <StatusBadge status={delivery.status} />
      </Box>
      <Typography variant="body2">Cliente: {clientName}</Typography>
      <Typography variant="body2" color="text.secondary">Região: {region}</Typography>
      
      {(!isShipment && (delivery as Delivery).courierName) && (
        <Typography variant="body2" color="text.secondary">Entregador: {(delivery as Delivery).courierName}</Typography>
      )}

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2, pt: 1, borderTop: '1px solid #f1f5f9' }}>
        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
          {formatCurrency(price)}
        </Typography>
      </Box>
    </SectionCard>
  );
};
