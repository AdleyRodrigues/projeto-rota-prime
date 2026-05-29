import React, { useState } from 'react';
import { Box, Typography, TextField, Chip, Snackbar, Alert } from '@mui/material';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { BackHeader } from '../../../components/BackHeader/BackHeader';
import { AdminUserCard } from '../components/AdminUserCard';
import { usersMock } from '../../../data/mocks/users.mock';
import type { UserProfile } from '../../../types';
import { tokens } from '../../../app/tokens';

export const AdminUsersPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | UserProfile>('all');
  const [search, setSearch] = useState('');
  const [msg, setMsg] = useState('');

  const filtered = usersMock.filter(u => {
    if (filter !== 'all' && u.profile !== filter) return false;
    if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <BackHeader title="Usuários" subtitle="Clientes, comércios e entregadores" profile="admin" />

      <PageContainer sx={{ flexGrow: 1, py: 3, pb: 10 }}>
        
        <TextField 
          label="Buscar por Nome ou E-mail" 
          fullWidth 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ mb: 2 }}
        />

        <Box sx={{ display: 'flex', gap: 1, overflowX: 'auto', pb: 2, mb: 2 }}>
          <Chip label="Todos" onClick={() => setFilter('all')} color={filter === 'all' ? 'primary' : 'default'} sx={{ bgcolor: filter === 'all' ? tokens.colors.admin : undefined }} />
          <Chip label="Clientes" onClick={() => setFilter('customer')} color={filter === 'customer' ? 'primary' : 'default'} sx={{ bgcolor: filter === 'customer' ? tokens.colors.admin : undefined }} />
          <Chip label="Comércios" onClick={() => setFilter('commerce')} color={filter === 'commerce' ? 'primary' : 'default'} sx={{ bgcolor: filter === 'commerce' ? tokens.colors.admin : undefined }} />
          <Chip label="Entregadores" onClick={() => setFilter('courier')} color={filter === 'courier' ? 'primary' : 'default'} sx={{ bgcolor: filter === 'courier' ? tokens.colors.admin : undefined }} />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {filtered.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>Nenhum usuário encontrado.</Typography>
          ) : (
            filtered.map(user => (
              <AdminUserCard 
                key={user.id} 
                user={user} 
                onClick={() => setMsg('Detalhes completos indisponíveis nesta versão demonstrativa.')}
              />
            ))
          )}
        </Box>

      </PageContainer>
      
      <Snackbar open={!!msg} autoHideDuration={3000} onClose={() => setMsg('')}>
        <Alert severity="info" onClose={() => setMsg('')}>{msg}</Alert>
      </Snackbar>
    </Box>
  );
};
