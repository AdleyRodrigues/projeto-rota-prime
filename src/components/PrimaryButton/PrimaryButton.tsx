import React from 'react';
import { Button, type ButtonProps } from '@mui/material';
import { getProfileColor, type ProfileType } from '../../app/tokens';

export interface PrimaryButtonProps extends ButtonProps {
  profile?: ProfileType;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({ 
  profile, 
  sx, 
  children, 
  ...rest 
}) => {
  return (
    <Button
      variant="contained"
      fullWidth
      size="large"
      sx={{
        backgroundColor: profile ? getProfileColor(profile) : undefined,
        color: '#fff',
        '&:hover': {
          backgroundColor: profile ? getProfileColor(profile) : undefined,
          filter: 'brightness(0.9)',
        },
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Button>
  );
};
