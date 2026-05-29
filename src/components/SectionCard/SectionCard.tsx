import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import { tokens } from '../../app/tokens';

import type { SxProps, Theme } from '@mui/material';

export interface SectionCardProps {
  title?: string;
  children: React.ReactNode;
  sx?: SxProps<Theme>;
  onClick?: () => void;
}

export const SectionCard: React.FC<SectionCardProps> = ({ title, children, sx, onClick }) => {
  return (
    <Card 
      onClick={onClick}
      sx={{ 
        mb: tokens.spacing.md, 
        cursor: onClick ? 'pointer' : 'default',
        transition: 'opacity 0.2s',
        '&:hover': onClick ? { opacity: 0.9 } : {},
        ...sx 
      }}
    >
      <CardContent sx={{ p: tokens.spacing.md, '&:last-child': { pb: tokens.spacing.md } }}>
        {title && (
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }} gutterBottom>
            {title}
          </Typography>
        )}
        {children}
      </CardContent>
    </Card>
  );
};
