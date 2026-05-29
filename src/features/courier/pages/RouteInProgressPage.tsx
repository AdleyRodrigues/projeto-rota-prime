import React, { useState } from 'react';
import { Box, Typography, Snackbar, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { BackHeader } from '../../../components/BackHeader/BackHeader';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import { PrimaryButton } from '../../../components/PrimaryButton/PrimaryButton';
import { formatCurrency } from '../../../utils/formatCurrency';
import { useAppStore } from '../../../store/appStore';
import { tokens } from '../../../app/tokens';

export const RouteInProgressPage: React.FC = () => {
  const { courierRoute, advanceRouteStop } = useAppStore();
  const navigate = useNavigate();
  const [msg, setMsg] = useState('');
  const [started, setStarted] = useState(false);

  if (!courierRoute) return <Box sx={{ p: 4 }}><Typography>Carregando rota...</Typography></Box>;

  const currentStopIndex = courierRoute.currentStopIndex;
  const totalStops = courierRoute.stops.length;
  const isFinished = currentStopIndex >= totalStops;
  const currentStop = !isFinished ? courierRoute.stops[currentStopIndex] : null;
  const nextStops = courierRoute.stops.slice(currentStopIndex + 1);

  const progress = isFinished ? 100 : Math.round((currentStopIndex / totalStops) * 100);

  const handleAction = (message: string) => {
    setMsg(message);
  };

  const handleConfirm = () => {
    advanceRouteStop();
    setMsg('Entrega confirmada com sucesso.');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <BackHeader 
        title={isFinished ? "Rota Concluída" : "Rota em Andamento"} 
        subtitle={isFinished ? "Todas entregues" : `Parada ${currentStopIndex + 1} de ${totalStops}`} 
        profile="courier" 
      />

      {/* Progress Bar */}
      <Box sx={{ height: 4, bgcolor: '#e2e8f0', width: '100%' }}>
        <Box sx={{ height: 4, bgcolor: tokens.colors.courier, width: `${progress}%`, transition: 'width 0.3s ease' }} />
      </Box>

      <PageContainer sx={{ flexGrow: 1, py: 3, pb: 10 }}>
        {isFinished ? (
          <SectionCard>
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2, color: tokens.colors.courier }}>
                🎉 Rota concluída com sucesso!
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Todas as entregas foram finalizadas. Ótimo trabalho!
              </Typography>
              <PrimaryButton profile="courier" onClick={() => navigate('/courier/dashboard')}>
                Voltar ao Início
              </PrimaryButton>
            </Box>
          </SectionCard>
        ) : (
          <>
            {/* Fake Map */}
            <Box 
              sx={{ 
                height: 150, 
                bgcolor: '#e2e8f0', 
                borderRadius: `${tokens.radius.card}px`, 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                mb: 3,
                border: `2px dashed ${tokens.colors.courier}`,
                opacity: 0.8
              }}
            >
              <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 'bold' }}>
                📍 Rota simulada
              </Typography>
            </Box>

            {/* Current Stop */}
            {currentStop && (
              <SectionCard title="Parada Atual">
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>{currentStop.deliveryId}</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>Cliente: {currentStop.customerName}</Typography>
                  <Typography variant="body2">{currentStop.address}</Typography>
                  <Typography variant="body2" color="text.secondary">{currentStop.region}</Typography>
                  <Typography variant="body1" sx={{ mt: 1, fontWeight: 'bold', color: tokens.colors.courier }}>
                    {formatCurrency(currentStop.price)}
                  </Typography>
                </Box>

                {!started ? (
                  <PrimaryButton profile="courier" onClick={() => setStarted(true)}>
                    Iniciar Rota
                  </PrimaryButton>
                ) : (
                  <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                    <PrimaryButton profile="courier" variant="outlined" onClick={() => handleAction('Foto registrada nesta versão demonstrativa.')}>
                      Tirar Foto
                    </PrimaryButton>
                    <PrimaryButton profile="courier" variant="outlined" onClick={() => handleAction('Assinatura registrada nesta versão demonstrativa.')}>
                      Assinatura
                    </PrimaryButton>
                    <Box sx={{ gridColumn: 'span 2' }}>
                      <PrimaryButton profile="courier" onClick={handleConfirm}>
                        Confirmar Entrega
                      </PrimaryButton>
                    </Box>
                  </Box>
                )}
              </SectionCard>
            )}

            {/* Next Stops */}
            {nextStops.length > 0 && (
              <>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, mt: 4 }}>Próximas Paradas</Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {nextStops.map(stop => (
                    <SectionCard key={stop.id}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{stop.customerName}</Typography>
                        <Typography variant="caption" sx={{ fontWeight: 'bold', color: tokens.colors.courier }}>
                          Ordem: {stop.order}
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{stop.address}</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{formatCurrency(stop.price)}</Typography>
                    </SectionCard>
                  ))}
                </Box>
              </>
            )}
          </>
        )}
      </PageContainer>

      <Snackbar open={!!msg} autoHideDuration={3000} onClose={() => setMsg('')}>
        <Alert severity="success" onClose={() => setMsg('')}>{msg}</Alert>
      </Snackbar>
    </Box>
  );
};
