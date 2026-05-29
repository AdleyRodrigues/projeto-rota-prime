import React, { useState, useEffect } from 'react';
import { Box, TextField, MenuItem, Typography, CircularProgress, Snackbar, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { BackHeader } from '../../../components/BackHeader/BackHeader';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import { PrimaryButton } from '../../../components/PrimaryButton/PrimaryButton';
import { shipmentSchema, type ShipmentFormData } from '../schemas/shipmentSchema';
import { formatCurrency } from '../../../utils/formatCurrency';
import { useAppStore } from '../../../store/appStore';
import { mockApi } from '../../../services/mockApi';

const regions = ['Centro', 'Bairro Novo', 'Zona Rural', 'Região Norte'];

export const CreateShipmentPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, createShipment } = useAppStore();
  const [loading, setLoading] = useState(false);
  const [estimatedCost, setEstimatedCost] = useState(12.90);
  const [msg, setMsg] = useState('');

  const { register, handleSubmit, watch, formState: { errors } } = useForm<ShipmentFormData>({
    resolver: zodResolver(shipmentSchema),
    defaultValues: { deliveryType: 'standard' }
  });

  const watchType = watch('deliveryType');
  const watchRegion = watch('region');

  useEffect(() => {
    let cost = watchType === 'express' ? 18.90 : 12.90;
    if (watchRegion === 'Zona Rural') cost += 7.00;
    setEstimatedCost(cost);
  }, [watchType, watchRegion]);

  const onSubmit = async (data: ShipmentFormData) => {
    setLoading(true);
    try {
      const newShipment = await mockApi.createShipmentMock({
        commerceName: currentUser?.name || 'Comércio',
        ...data,
        estimatedCost,
      });
      createShipment(newShipment);
      setMsg('Envio criado com sucesso!');
      setTimeout(() => navigate('/commerce/dashboard'), 1000);
    } catch {
      setMsg('Erro ao criar envio.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <BackHeader title="Criar Envio" subtitle="Novo pacote" profile="commerce" />

      <PageContainer sx={{ flexGrow: 1, py: 3, pb: 10 }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          
          <SectionCard title="1. Destinatário">
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField label="Nome Completo" fullWidth {...register('recipientName')} error={!!errors.recipientName} disabled={loading} />
              <TextField label="Telefone" fullWidth {...register('phone')} error={!!errors.phone} disabled={loading} />
              <TextField label="Endereço de Entrega" fullWidth {...register('address')} error={!!errors.address} disabled={loading} />
              <TextField label="Bairro" fullWidth {...register('district')} error={!!errors.district} disabled={loading} />
              <TextField select label="Região" fullWidth {...register('region')} error={!!errors.region} disabled={loading} defaultValue="">
                {regions.map(r => <MenuItem key={r} value={r}>{r}</MenuItem>)}
              </TextField>
            </Box>
          </SectionCard>

          <SectionCard title="2. Pacote" sx={{ mt: 2 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField label="Descrição dos Itens" fullWidth {...register('itemsDescription')} error={!!errors.itemsDescription} disabled={loading} />
              <TextField label="Peso Estimado (kg)" type="number" fullWidth {...register('estimatedWeight', { valueAsNumber: true })} error={!!errors.estimatedWeight} disabled={loading} />
              <TextField select label="Tipo de Entrega" fullWidth {...register('deliveryType')} error={!!errors.deliveryType} disabled={loading} defaultValue="standard">
                <MenuItem value="standard">Padrão</MenuItem>
                <MenuItem value="express">Expresso</MenuItem>
              </TextField>
            </Box>
          </SectionCard>

          <SectionCard title="3. Custo Estimado" sx={{ mt: 2 }}>
            <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main', textAlign: 'center', my: 2 }}>
              {formatCurrency(estimatedCost)}
            </Typography>
          </SectionCard>

          <Box sx={{ mt: 3 }}>
            <PrimaryButton type="submit" profile="commerce" disabled={loading}>
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Confirmar Envio'}
            </PrimaryButton>
          </Box>
        </form>
      </PageContainer>

      <Snackbar open={!!msg} autoHideDuration={3000} onClose={() => setMsg('')}>
        <Alert severity={msg.includes('Erro') ? 'error' : 'success'}>{msg}</Alert>
      </Snackbar>
    </Box>
  );
};
