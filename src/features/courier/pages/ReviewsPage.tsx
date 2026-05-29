import React from 'react';
import { Box, Typography, Rating } from '@mui/material';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { BackHeader } from '../../../components/BackHeader/BackHeader';
import { StatCard } from '../../../components/StatCard/StatCard';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import { formatDate } from '../../../utils/formatDate';
import { useAppStore } from '../../../store/appStore';
import { tokens } from '../../../app/tokens';

export const ReviewsPage: React.FC = () => {
  const { reviews } = useAppStore();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <BackHeader title="Minhas Avaliações" subtitle="Feedback dos clientes" profile="courier" />

      <PageContainer sx={{ flexGrow: 1, py: 3, pb: 10 }}>
        
        <SectionCard sx={{ bgcolor: tokens.colors.background, mb: 4 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <Typography variant="h3" sx={{ fontWeight: 'bold', color: tokens.colors.courier }}>4.8</Typography>
            <Rating value={4.8} precision={0.1} readOnly size="large" sx={{ my: 1 }} />
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Entregador Prime 🏆</Typography>
          </Box>
        </SectionCard>

        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 4 }}>
          <StatCard label="Positivas" value="96%" profile="courier" />
          <StatCard label="Entregas" value="142" profile="courier" />
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Comentários Recentes</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
          {reviews.map(review => (
            <SectionCard key={review.id}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>{review.customerName}</Typography>
                <Typography variant="caption" color="text.secondary">{formatDate(review.date)}</Typography>
              </Box>
              <Rating value={review.rating} size="small" readOnly sx={{ mb: 1 }} />
              <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic', mb: 1 }}>
                "{review.comment}"
              </Typography>
              <Typography variant="caption" sx={{ color: tokens.colors.courier, fontWeight: 'bold' }}>
                Pedido: {review.deliveryId}
              </Typography>
            </SectionCard>
          ))}
        </Box>

        <SectionCard title="Dicas de Ouro">
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
            <Typography variant="body2">✅ Confirme o recebimento com o cliente</Typography>
            <Typography variant="body2">✅ Informe atrasos antecipadamente</Typography>
            <Typography variant="body2">✅ Cuide bem das embalagens</Typography>
            <Typography variant="body2">✅ Seja pontual nos horários combinados</Typography>
          </Box>
        </SectionCard>
      </PageContainer>
    </Box>
  );
};
