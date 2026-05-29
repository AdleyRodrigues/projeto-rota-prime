import React, { useState } from 'react';
import { Box, Typography, Snackbar, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import StorefrontIcon from '@mui/icons-material/Storefront';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { AppHeader } from '../../../components/AppHeader/AppHeader';
import { ActionCard } from '../../../components/ActionCard/ActionCard';
import { useAppStore } from '../../../store/appStore';
import { tokens } from '../../../app/tokens';

export const CustomerHomePage: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, deliveries } = useAppStore();
  const [msg, setMsg] = useState('');

  const myDeliveries = deliveries.slice(0, 4);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <AppHeader 
        title={`OLÁ, ${currentUser?.name.split(' ')[0] || 'CLIENTE'}`} 
        subtitle="Entrega rápida hoje?"
        profile="customer"
        showAvatarMenu
      />

      <PageContainer sx={{ pb: 10 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr', gap: 0, mb: 4 }}>
          <ActionCard
            icon={<LocalShippingIcon />}
            title="Enviar Encomenda"
            description="Criar nova entrega"
            iconColor={tokens.colors.customer}
            onClick={() => navigate('/customer/create-delivery')}
          />
          <ActionCard
            icon={<LocationOnIcon />}
            title="Rastrear Pedido"
            description="Acompanhar entregas"
            iconColor={tokens.colors.commerce}
            onClick={() => navigate('/customer/tracking/123')}
          />
          <ActionCard
            icon={<StorefrontIcon />}
            title="Pontos Prime"
            description="Locais de coleta"
            iconColor={tokens.colors.customer}
            onClick={() => navigate('/customer/prime-points')}
          />
          <ActionCard
            icon={<SupportAgentIcon />}
            title="Suporte"
            description="Fale conosco"
            iconColor={tokens.colors.commerce}
            onClick={() => setMsg('Suporte indisponível nesta versão demonstrativa')}
          />
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 800, mb: 2, fontSize: '14px', color: tokens.colors.text.primary }}>
          Entregas Recentes
        </Typography>

        <Box sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          bgcolor: '#f8fafc', 
          borderRadius: tokens.radius.xl,
          p: 2,
          gap: 2
        }}>
          {myDeliveries.map(delivery => (
            <Box key={delivery.id} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ 
                  width: 8, height: 8, borderRadius: '50%', 
                  bgcolor: delivery.status === 'delivered' ? '#10b981' : (delivery.status === 'canceled' ? '#ef4444' : tokens.colors.customer)
                }} />
                <Box>
                  <Typography sx={{ fontWeight: 800, fontSize: '13px', color: tokens.colors.text.primary }}>
                    {delivery.id}
                  </Typography>
                  <Typography sx={{ fontSize: '11px', color: tokens.colors.text.secondary, fontWeight: 500 }}>
                    {delivery.status === 'pending' ? 'Pendente' : delivery.status === 'in_route' ? 'Em rota' : delivery.status === 'delivered' ? 'Entregue' : 'Coletado'}
                  </Typography>
                </Box>
              </Box>
              <Typography sx={{ fontSize: '11px', color: tokens.colors.text.secondary, fontWeight: 600 }}>
                {delivery.status === 'delivered' ? 'Ontem' : 'Hoje'}
              </Typography>
            </Box>
          ))}
        </Box>
      </PageContainer>

      <Snackbar open={!!msg} autoHideDuration={3000} onClose={() => setMsg('')}>
        <Alert severity="info" onClose={() => setMsg('')}>{msg}</Alert>
      </Snackbar>
    </Box>
  );
};
