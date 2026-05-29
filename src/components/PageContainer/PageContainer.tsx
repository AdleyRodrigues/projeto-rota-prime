import React from 'react';
import { Box, type BoxProps } from '@mui/material';
import { tokens } from '../../app/tokens';

interface PageContainerProps extends BoxProps {
  noPadding?: boolean;
  background?: string;
  overlap?: boolean;
}

export const PageContainer: React.FC<PageContainerProps> = ({ 
  children, 
  noPadding = false, 
  background = tokens.colors.surface,
  overlap = true,
  sx,
  ...rest 
}) => {
  return (
    <Box
      sx={{
        flexGrow: 1,
        width: '100%',
        backgroundColor: background,
        p: noPadding ? 0 : tokens.spacing.md,
        display: 'flex',
        flexDirection: 'column',
        mt: overlap ? -4 : 0,
        borderTopLeftRadius: overlap ? 24 : 0,
        borderTopRightRadius: overlap ? 24 : 0,
        position: 'relative',
        zIndex: 10,
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Box>
  );
};
