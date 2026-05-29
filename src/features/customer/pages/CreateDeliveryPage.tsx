import React, { useState, useEffect } from 'react';
import { Box, TextField, MenuItem, Typography, CircularProgress, Snackbar, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { BackHeader } from '../../../components/BackHeader/BackHeader';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import { PrimaryButton } from '../../../components/PrimaryButton/PrimaryButton';
import { deliverySchema, type DeliveryFormData } from '../schemas/deliverySchema';
import { formatCurrency } from '../../../utils/formatCurrency';
import { useAppStore } from '../../../store/appStore';
import { mockApi } from '../../../services/mockApi';

const regions = ['Centro', 'Bairro Novo', 'Zona Rural', 'Região Norte'];

export const CreateDeliveryPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, createDelivery } = useAppStore();
  const [loading, setLoading] = useState(false);
  const [estimatedPrice, setEstimatedPrice] = useState(8.00);
  const [msg, setMsg] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<DeliveryFormData>({
    resolver: zodResolver(deliverySchema),
    defaultValues: {
      urgent: false,
    }
  });

  const watchUrgent = watch('urgent');
  const watchRegion = watch('region');

  useEffect(() => {
    let price = 8.00;
    if (watchUrgent) price += 5.00;
    if (watchRegion === 'Zona Rural') price += 7.00;
    setEstimatedPrice(price);
  }, [watchUrgent, watchRegion]);

  const onSubmit = async (data: DeliveryFormData) => {
    setLoading(true);
    try {
      const newDelivery = await mockApi.createDeliveryMock({
        customerName: currentUser?.name || 'Cliente',
        pickupAddress: data.pickupAddress,
        deliveryAddress: data.deliveryAddress,
        region: data.region,
        productType: data.productType,
        estimatedWeight: data.estimatedWeight,
        urgent: data.urgent,
        estimatedPrice,
      });
      
      createDelivery(newDelivery);
      
      setMsg('Entrega criada com sucesso!');
      setTimeout(() => {
        navigate(`/customer/tracking/${newDelivery.id.replace('#', '')}`);
      }, 1000);
    } catch (error) {
      setMsg('Erro ao criar entrega.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <BackHeader title="Criar Entrega" subtitle="Preencha os detalhes" profile="customer" />

      <PageContainer sx={{ flexGrow: 1, py: 3, pb: 10 }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <SectionCard>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField
                label="Tipo de Produto"
                fullWidth
                {...register('productType')}
                error={!!errors.productType}
                helperText={errors.productType?.message}
                disabled={loading}
              />
              <TextField
                label="Endereço de Coleta"
                fullWidth
                {...register('pickupAddress')}
                error={!!errors.pickupAddress}
                helperText={errors.pickupAddress?.message}
                disabled={loading}
              />
              <TextField
                label="Endereço de Entrega"
                fullWidth
                {...register('deliveryAddress')}
                error={!!errors.deliveryAddress}
                helperText={errors.deliveryAddress?.message}
                disabled={loading}
              />
              <TextField
                select
                label="Região"
                fullWidth
                {...register('region')}
                error={!!errors.region}
                helperText={errors.region?.message}
                disabled={loading}
                defaultValue=""
              >
                {regions.map((region) => (
                  <MenuItem key={region} value={region}>
                    {region}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                label="Peso Estimado (kg)"
                type="number"
                fullWidth
                {...register('estimatedWeight', { valueAsNumber: true })}
                error={!!errors.estimatedWeight}
                helperText={errors.estimatedWeight?.message}
                disabled={loading}
              />
              <TextField
                select
                label="Entrega Urgente?"
                fullWidth
                {...register('urgent')}
                error={!!errors.urgent}
                helperText={errors.urgent?.message}
                disabled={loading}
                defaultValue="false"
              >
                <MenuItem value="false">Não</MenuItem>
                <MenuItem value="true">Sim</MenuItem>
              </TextField>
            </Box>
          </SectionCard>

          <SectionCard title="Valor Estimado">
            <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main', textAlign: 'center', my: 2 }}>
              {formatCurrency(estimatedPrice)}
            </Typography>
          </SectionCard>

          <Box sx={{ mt: 3 }}>
            <PrimaryButton type="submit" profile="customer" disabled={loading}>
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Confirmar Entrega'}
            </PrimaryButton>
          </Box>
        </form>
      </PageContainer>

      <Snackbar open={!!msg} autoHideDuration={3000} onClose={() => setMsg('')}>
        <Alert severity={msg.includes('Erro') ? 'error' : 'success'} onClose={() => setMsg('')}>{msg}</Alert>
      </Snackbar>
    </Box>
  );
};
