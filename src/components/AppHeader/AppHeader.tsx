import React, { useState } from 'react';
import { Box, Typography, Avatar, IconButton, Menu, MenuItem, ListItemIcon } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/appStore';
import { getProfileColor, type ProfileType, tokens } from '../../app/tokens';

export interface AppHeaderProps {
  title?: string;
  subtitle?: string;
  profile?: ProfileType;
  rightSlot?: React.ReactNode;
  showAvatarMenu?: boolean;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ 
  title, 
  subtitle, 
  profile, 
  rightSlot,
  showAvatarMenu = false
}) => {
  const navigate = useNavigate();
  const { logout } = useAppStore();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose();
    logout();
    navigate('/', { replace: true });
  };

  return (
    <Box
      sx={{
        backgroundColor: getProfileColor(profile),
        color: '#fff',
        px: tokens.spacing.md,
        pt: tokens.spacing.lg,
        pb: 8, // Large padding bottom for the overlap effect
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Row: Logo & Avatar/Menu */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: 'rgba(255,255,255,0.9)', p: 0.5, pr: 1.5, borderRadius: 8 }}>
          <Box 
            component="img" 
            src="/logo.png" 
            alt="Logo" 
            sx={{ height: 24, objectFit: 'contain' }} 
          />
        </Box>
        
        {showAvatarMenu ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar sx={{ width: 32, height: 32, bgcolor: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.5)' }} />
            <IconButton 
              size="small" 
              sx={{ color: '#fff', p: 0 }}
              onClick={handleMenuClick}
            >
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
              sx={{ '& .MuiPaper-root': { mt: 1, borderRadius: 3, minWidth: 150 } }}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
              <MenuItem onClick={handleLogout}>
                <ListItemIcon>
                  <LogoutIcon fontSize="small" color="error" />
                </ListItemIcon>
                <Typography color="error" sx={{ fontWeight: 'bold' }}>
                  Sair
                </Typography>
              </MenuItem>
            </Menu>
          </Box>
        ) : (
          rightSlot && <Box>{rightSlot}</Box>
        )}
      </Box>

      {/* Texts */}
      <Box sx={{ pl: 1 }}>
        {title && (
          <Typography variant="body2" sx={{ fontWeight: 800, textTransform: 'uppercase', fontSize: '11px', opacity: 0.9 }}>
            {title}
          </Typography>
        )}
        {subtitle && (
          <Typography variant="h6" sx={{ fontWeight: 900, lineHeight: 1.2, mt: 0.5 }}>
            {subtitle.toUpperCase()}
          </Typography>
        )}
      </Box>
    </Box>
  );
};
