import React from 'react';
import { Card, CardActionArea, CardContent, Typography, Box } from '@mui/material';
import { getProfileColor, type ProfileType, tokens } from '../../app/tokens';

export interface ActionCardProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  profile?: ProfileType;
  iconColor?: string; // Cor customizada para sobrepor o profile
  onClick?: () => void;
}

export const ActionCard: React.FC<ActionCardProps> = ({ 
  title, 
  description, 
  icon, 
  profile, 
  iconColor,
  onClick 
}) => {
  const finalColor = iconColor || (profile ? getProfileColor(profile) : tokens.colors.text.primary);

  return (
    <Card sx={{ 
      mb: 1.5, 
      boxShadow: 'none', 
      border: '1px solid rgba(0,0,0,0.08)',
      borderRadius: tokens.radius.xl 
    }}>
      <CardActionArea onClick={onClick}>
        <CardContent sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
          {icon && (
            <Box sx={{ 
              mr: 2, 
              width: 48,
              height: 48,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: tokens.radius.md,
              backgroundColor: `${finalColor}1A`, // 10% opacity
              color: finalColor
            }}>
              {icon}
            </Box>
          )}
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 800, color: finalColor, fontSize: '15px', lineHeight: 1.2 }}>
              {title}
            </Typography>
            {description && (
              <Typography variant="body2" sx={{ mt: 0.5, fontSize: '12px', color: tokens.colors.text.secondary, fontWeight: 500 }}>
                {description}
              </Typography>
            )}
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};
