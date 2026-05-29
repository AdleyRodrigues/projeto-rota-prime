import React, { useState } from 'react';
import { Box, Typography, Checkbox, TextField, Snackbar, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { BackHeader } from '../../../components/BackHeader/BackHeader';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import { PrimaryButton } from '../../../components/PrimaryButton/PrimaryButton';
import { StatusBadge } from '../../../components/StatusBadge/StatusBadge';
import { useAppStore } from '../../../store/appStore';
import { tokens } from '../../../app/tokens';

export const BatchPickupPage: React.FC = () => {
  const navigate = useNavigate();
  const { shipments } = useAppStore();
  
  const availableShipments = shipments.filter(s => s.status === 'pending');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [msg, setMsg] = useState('');

  const toggleSelectAll = () => {
    if (selectedIds.length === availableShipments.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(availableShipments.map(s => s.id));
    }
  };

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(s => s !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleSubmit = () => {
    setMsg('Coleta em lote agendada com sucesso.');
    setTimeout(() => {
      navigate('/commerce/dashboard');
    }, 2000);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <BackHeader title="Coleta em Lote" subtitle="Agende múltiplas coletas de uma vez" profile="commerce" />

      <PageContainer sx={{ flexGrow: 1, py: 3, pb: 10 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
            Pedidos disponíveis ({availableShipments.length})
          </Typography>
          <PrimaryButton variant="text" size="small" profile="commerce" onClick={toggleSelectAll}>
            {selectedIds.length === availableShipments.length ? 'Desmarcar Todos' : 'Selecionar Todos'}
          </PrimaryButton>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
          {availableShipments.length === 0 ? (
            <Typography variant="body2" color="text.secondary">Nenhum pedido pendente para coleta.</Typography>
          ) : (
            availableShipments.map(s => (
              <SectionCard key={s.id} sx={{ p: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Checkbox 
                    checked={selectedIds.includes(s.id)} 
                    onChange={() => toggleSelect(s.id)} 
                    sx={{ color: tokens.colors.commerce, '&.Mui-checked': { color: tokens.colors.commerce } }}
                  />
                  <Box sx={{ flexGrow: 1, ml: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>{s.id}</Typography>
                      <StatusBadge status={s.status} />
                    </Box>
                    <Typography variant="body2">{s.recipientName}</Typography>
                    <Typography variant="caption" color="text.secondary">{s.district} - {s.region}</Typography>
                  </Box>
                </Box>
              </SectionCard>
            ))
          )}
        </Box>

        <SectionCard title="Detalhes do Agendamento">
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
            <TextField 
              label="Data e hora preferida" 
              type="datetime-local" 
              fullWidth 
              slotProps={{ inputLabel: { shrink: true } }}
            />
            <TextField 
              label="Observações" 
              multiline 
              rows={2} 
              fullWidth 
              placeholder="Ex: Tocar o interfone..."
            />
          </Box>
        </SectionCard>

        <Box sx={{ mt: 4 }}>
          <PrimaryButton 
            profile="commerce" 
            onClick={handleSubmit}
            disabled={selectedIds.length === 0}
          >
            Agendar Coleta ({selectedIds.length})
          </PrimaryButton>
        </Box>
      </PageContainer>

      <Snackbar open={!!msg} autoHideDuration={3000} onClose={() => setMsg('')}>
        <Alert severity="success" onClose={() => setMsg('')}>{msg}</Alert>
      </Snackbar>
    </Box>
  );
};
