import React from 'react';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { PrimaryButton } from '../../../components/PrimaryButton/PrimaryButton';
import { tokens } from '../../../app/tokens';

export const SplashPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <PageContainer 
      overlap={false}
      sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center',
        textAlign: 'center',
        backgroundColor: tokens.colors.background
      }}
    >
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <Box 
          component="img" 
          src="/logo.png" 
          alt="Rota Prime Logo" 
          sx={{ maxWidth: 150, mb: 3, animation: 'fadeIn 1.5s ease-in-out' }} 
        />
        <Typography variant="h4" sx={{ fontWeight: 'bold', color: tokens.colors.customer, mb: 1 }}>
          Rota Prime
        </Typography>
        <Typography variant="subtitle1" sx={{ fontWeight: 500, color: 'text.secondary', mb: 2 }}>
          Logística inteligente local
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 280, mx: 'auto' }}>
          Entregas rápidas, acessíveis e rastreáveis para clientes, comércios e entregadores.
        </Typography>
      </Box>

      <Box sx={{ width: '100%', pb: 4 }}>
        <PrimaryButton profile="customer" onClick={() => navigate('/login')}>
          Começar
        </PrimaryButton>
      </Box>

      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </PageContainer>
  );
};
