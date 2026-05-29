import React from 'react';
import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { tokens } from '../app/tokens';

export const MobileAppLayout: React.FC = () => {
  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100dvh',
        display: 'flex',
        justifyContent: 'center',
        backgroundColor: tokens.colors.background,
        overflowX: 'hidden',
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: tokens.layout.mobileMaxWidth,
          minHeight: '100dvh',
          backgroundColor: tokens.colors.surface,
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M-100,50 Q150,300 400,50 T900,50' fill='none' stroke='%2300000005' stroke-width='4'/%3E%3Cpath d='M-100,150 Q150,400 400,150 T900,150' fill='none' stroke='%2300000005' stroke-width='4'/%3E%3Cpath d='M-100,850 Q150,600 400,850 T900,850' fill='none' stroke='%2300000005' stroke-width='4'/%3E%3Cpath d='M-100,950 Q150,700 400,950 T900,950' fill='none' stroke='%2300000005' stroke-width='4'/%3E%3C/svg%3E")`,
          backgroundAttachment: 'fixed',
          boxShadow: { xs: 'none', sm: tokens.shadows.card },
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          overflowX: 'hidden',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};
