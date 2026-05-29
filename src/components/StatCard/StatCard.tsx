import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { getProfileColor, type ProfileType, tokens } from '../../app/tokens';

export interface StatCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  profile?: ProfileType;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, icon, profile }) => {
  return (
    <Card sx={{ flex: 1, minWidth: 100 }}>
      <CardContent sx={{ p: tokens.spacing.md, '&:last-child': { pb: tokens.spacing.md } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, color: profile ? getProfileColor(profile) : 'text.secondary' }}>
          {icon}
          <Typography variant="body2" color="text.secondary" noWrap>
            {label}
          </Typography>
        </Box>
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
};
