import React from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';
import { getProfileColor, type ProfileType, tokens } from '../../app/tokens';

export interface BackHeaderProps {
  title: string;
  subtitle?: string;
  profile?: ProfileType;
}

export const BackHeader: React.FC<BackHeaderProps> = ({ title, subtitle, profile }) => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        backgroundColor: getProfileColor(profile),
        color: '#fff',
        px: tokens.spacing.sm,
        pt: tokens.spacing.xl,
        pb: tokens.spacing.md,
        minHeight: tokens.layout.headerHeight,
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        boxShadow: tokens.shadows.header,
      }}
    >
      <IconButton 
        onClick={() => navigate(-1)} 
        sx={{ color: '#fff' }}
        aria-label="voltar"
      >
        <ArrowBackIcon />
      </IconButton>
      <Box>
        <Typography variant="h6" sx={{ fontWeight: 'bold', lineHeight: 1.2 }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            {subtitle}
          </Typography>
        )}
      </Box>
    </Box>
  );
};
