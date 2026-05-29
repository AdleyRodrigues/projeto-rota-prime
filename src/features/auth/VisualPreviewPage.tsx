import React from 'react';
import { Box, Typography, TextField } from '@mui/material';
import { PageContainer } from '../../components/PageContainer';
import { AppHeader } from '../../components/AppHeader';
import { BackHeader } from '../../components/BackHeader';
import { SectionCard } from '../../components/SectionCard';
import { PrimaryButton } from '../../components/PrimaryButton';
import { StatCard } from '../../components/StatCard';
import { ActionCard } from '../../components/ActionCard';
import { StatusBadge } from '../../components/StatusBadge';
import { tokens } from '../../app/tokens';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import InventoryIcon from '@mui/icons-material/Inventory';

export const VisualPreviewPage: React.FC = () => {
  return (
    <PageContainer noPadding background={tokens.colors.background}>
      <AppHeader title="AppHeader Azul" subtitle="Cliente" profile="customer" />
      <Box sx={{ mt: 2 }} />
      <BackHeader title="BackHeader Laranja" subtitle="Comércio" profile="commerce" />
      
      <Box sx={{ p: tokens.spacing.md, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ alignSelf: 'center', mb: 3 }}>
          <img src="/logo.png" alt="Rota Prime Logo" style={{ maxHeight: 60, objectFit: 'contain' }} />
        </Box>

        <Typography variant="h6" gutterBottom>Tokens & Cores</Typography>
        <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
          {['customer', 'commerce', 'courier', 'admin'].map(p => (
            <Box key={p} sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: tokens.colors[p as keyof typeof tokens.colors] }} />
          ))}
        </Box>

        <SectionCard title="Componente: SectionCard">
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Este é o card base que usaremos para agrupar informações na tela.
          </Typography>
          <TextField 
            fullWidth 
            label="Exemplo de TextField (MUI)" 
            variant="outlined" 
            sx={{ mb: 2 }}
          />
        </SectionCard>

        <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>StatCards</Typography>
        <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
          <StatCard label="Ganhos" value="R$ 150,00" icon={<AttachMoneyIcon fontSize="small" />} profile="courier" />
          <StatCard label="Entregas" value="12" icon={<LocalShippingIcon fontSize="small" />} profile="customer" />
        </Box>

        <Typography variant="h6" gutterBottom>ActionCards</Typography>
        <ActionCard 
          title="Nova Entrega" 
          description="Criar um novo pedido de envio"
          icon={<InventoryIcon />}
          profile="commerce"
          onClick={() => alert('Clicou!')}
        />

        <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>Status Badges</Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
          <StatusBadge status="pending" />
          <StatusBadge status="in_route" />
          <StatusBadge status="delivered" />
          <StatusBadge status="canceled" />
        </Box>

        <Typography variant="h6" gutterBottom>Primary Buttons</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
          <PrimaryButton profile="customer">Botão Cliente (Azul)</PrimaryButton>
          <PrimaryButton profile="commerce">Botão Comércio (Laranja)</PrimaryButton>
          <PrimaryButton profile="admin">Botão Admin (Roxo)</PrimaryButton>
        </Box>

      </Box>
    </PageContainer>
  );
};
