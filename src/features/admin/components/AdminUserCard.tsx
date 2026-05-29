import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import { getProfileColor } from '../../../app/tokens';
import type { UserProfile } from '../../../types';

interface AdminUserCardProps {
  user: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    profile: UserProfile;
  };
  onClick?: () => void;
}

const profileLabels: Record<UserProfile, string> = {
  customer: 'Cliente',
  commerce: 'Comércio',
  courier: 'Entregador',
  admin: 'Admin',
};

export const AdminUserCard: React.FC<AdminUserCardProps> = ({ user, onClick }) => {
  return (
    <SectionCard onClick={onClick}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>{user.name}</Typography>
        <Chip 
          label={profileLabels[user.profile]} 
          size="small" 
          sx={{ bgcolor: getProfileColor(user.profile), color: '#fff', fontWeight: 'bold' }} 
        />
      </Box>
      <Typography variant="body2" color="text.secondary">{user.email}</Typography>
      <Typography variant="body2" color="text.secondary">{user.phone}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{user.address}</Typography>
      <Box sx={{ mt: 2 }}>
        <Chip label="Ativo" size="small" color="success" variant="outlined" />
      </Box>
    </SectionCard>
  );
};
