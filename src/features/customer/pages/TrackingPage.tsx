import React, { useState, useEffect } from 'react';
import { Box, Typography, Snackbar, Alert, Avatar } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { BackHeader } from '../../../components/BackHeader/BackHeader';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import { PrimaryButton } from '../../../components/PrimaryButton/PrimaryButton';
import { DeliveryStatusTimeline } from '../components/DeliveryStatusTimeline';
import { DeliveryReviewModal } from '../components/DeliveryReviewModal';
import { getNextDeliveryStatus } from '../utils/getNextDeliveryStatus';
import { useAppStore } from '../../../store/appStore';
import type { DeliveryStatus, Delivery } from '../../../types';
import { tokens } from '../../../app/tokens';

export const TrackingPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { deliveries, updateDeliveryStatus } = useAppStore();
  
  const [delivery, setDelivery] = useState<Delivery | null>(null);
  const [status, setStatus] = useState<DeliveryStatus>('pending');
  const [modalOpen, setModalOpen] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    // Procura na store pelo ID
    const found = deliveries.find(d => d.id === `#${id}`);
    if (found) {
      setDelivery(found);
      setStatus(found.status);
    } else {
      // Cria um mock se não encontrar (ex: id 123 fixo na Home)
      setDelivery({
        id: `#${id}`,
        customerName: 'Cliente',
        pickupAddress: 'Mercado Central',
        deliveryAddress: 'Rua das Flores, 123',
        region: 'Centro',
        productType: 'Alimentação',
        estimatedWeight: 2,
        urgent: true,
        estimatedPrice: 15.00,
        status: 'pending',
        courierName: 'Carlos Silva',
        courierPhone: '(11) 99999-9999',
        courierRating: 5.0,
        createdAt: new Date().toISOString()
      });
      setStatus('pending');
    }
  }, [id, deliveries]);

  const handleNextStep = () => {
    const next = getNextDeliveryStatus(status);
    setStatus(next);
    if (delivery) {
      updateDeliveryStatus(delivery.id, next);
    }
    
    if (next === 'delivered') {
      setTimeout(() => setModalOpen(true), 1000);
    }
  };

  const handleReviewSubmit = () => {
    setModalOpen(false);
    setMsg('Avaliação enviada com sucesso');
    setTimeout(() => {
      navigate('/customer/home');
    }, 2000);
  };

  if (!delivery) return <Box sx={{ p: 4 }}><Typography>Carregando...</Typography></Box>;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <BackHeader title="Rastreamento" subtitle={`Pedido ${delivery.id}`} profile="customer" />

      <PageContainer sx={{ flexGrow: 1, py: 3, pb: 10 }}>
        
        {/* Card do Entregador */}
        <SectionCard>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar sx={{ width: 50, height: 50, bgcolor: tokens.colors.customer }}>
              {delivery.courierName?.charAt(0) || 'E'}
            </Avatar>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                {delivery.courierName || 'Buscando entregador...'}
              </Typography>
              {delivery.courierRating && (
                <Typography variant="body2" color="text.secondary">
                  ⭐ {delivery.courierRating.toFixed(1)}
                </Typography>
              )}
            </Box>
            <Typography variant="body2" color="text.secondary">
              {delivery.courierPhone}
            </Typography>
          </Box>
        </SectionCard>

        {/* Mapa Fake */}
        <Box 
          sx={{ 
            height: 150, 
            bgcolor: '#e2e8f0', 
            borderRadius: `${tokens.radius.card}px`, 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            my: 3,
            border: `2px dashed ${tokens.colors.customer}`,
            opacity: 0.8
          }}
        >
          <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 'bold' }}>
            📍 Rota Simulada
          </Typography>
        </Box>

        {/* Status Info */}
        <SectionCard>
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
            {status === 'delivered' ? 'Entrega Concluída' : 'Entregador em movimento'}
          </Typography>
          {status !== 'delivered' && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Tempo estimado: 18min
            </Typography>
          )}

          <DeliveryStatusTimeline status={status} />
        </SectionCard>

        <Box sx={{ mt: 3 }}>
          <PrimaryButton 
            profile="customer" 
            onClick={handleNextStep} 
            disabled={status === 'delivered' || status === 'canceled'}
          >
            {status === 'delivered' ? 'Concluído' : 'Simular próxima etapa'}
          </PrimaryButton>
        </Box>
      </PageContainer>

      <DeliveryReviewModal 
        open={modalOpen} 
        onClose={() => setModalOpen(false)} 
        onSubmit={handleReviewSubmit}
      />

      <Snackbar open={!!msg} autoHideDuration={3000} onClose={() => setMsg('')}>
        <Alert severity="success" onClose={() => setMsg('')}>{msg}</Alert>
      </Snackbar>
    </Box>
  );
};
