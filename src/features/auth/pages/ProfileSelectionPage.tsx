import React, { useState } from 'react';
import { Box, Typography, Snackbar, Alert, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import PersonIcon from '@mui/icons-material/Person';
import StorefrontIcon from '@mui/icons-material/Storefront';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import HelpIcon from '@mui/icons-material/Help';
import { tokens } from '../../../app/tokens';

export const ProfileSelectionPage: React.FC = () => {
  const navigate = useNavigate();
  const [showHelp, setShowHelp] = useState(false);

  const ProfileButton = ({ 
    icon: Icon, 
    title, 
    subtitle, 
    color, 
    onClick 
  }: { 
    icon: any; 
    title: string; 
    subtitle: string; 
    color: string; 
    onClick: () => void; 
  }) => (
    <Box
      onClick={onClick}
      sx={{
        backgroundColor: color,
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        alignSelf: 'stretch',
        width: '100%',
        p: 2,
        borderRadius: 4,
        mb: 2,
        cursor: 'pointer',
        boxSizing: 'border-box',
        transition: 'opacity 0.2s',
        '&:hover': {
          opacity: 0.9,
        }
      }}
    >
      <Box sx={{ 
        mr: 2, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        border: '1px solid rgba(255,255,255,0.4)',
        borderRadius: '50%',
        width: 48,
        height: 48,
        flexShrink: 0
      }}>
        <Icon fontSize="medium" />
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, minWidth: 0 }}>
        <Typography sx={{ fontWeight: 800, fontSize: { xs: '1rem', sm: '1.1rem' }, lineHeight: 1.2, mb: 0.5, wordBreak: 'break-word' }}>
          {title}
        </Typography>
        <Typography sx={{ fontSize: '0.75rem', opacity: 0.9, fontWeight: 500, lineHeight: 1.2, wordBreak: 'break-word' }}>
          {subtitle}
        </Typography>
      </Box>
    </Box>
  );

  return (
    <PageContainer overlap={false} sx={{ display: 'flex', flexDirection: 'column', backgroundColor: 'transparent', boxShadow: 'none' }}>
      <Box sx={{ mt: 4, mb: 4, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Box 
          component="img" 
          src="/logo.png" 
          alt="Rota Prime Logo" 
          sx={{ maxWidth: 160, mb: 4 }} 
        />
        
        <Typography variant="subtitle1" sx={{ color: 'text.primary', fontWeight: 800, letterSpacing: 1 }}>
          SEJA BEM-VINDO!
        </Typography>
        <Typography variant="h5" sx={{ fontWeight: 900, mt: 0.5 }}>
          COMO VOCÊ SE<br/>IDENTIFICA?
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, px: tokens.spacing.md }}>
        <ProfileButton
          icon={PersonIcon}
          title="CLIENTE"
          subtitle="ENVIAR E RASTREAR ENCOMENDAS"
          color={tokens.colors.customer}
          onClick={() => navigate('/register/customer')}
        />
        
        <ProfileButton
          icon={StorefrontIcon}
          title="COMÉRCIO"
          subtitle="GERENCIAR ENTREGAS DO NEGÓCIO"
          color={tokens.colors.commerce}
          onClick={() => navigate('/register/commerce')}
        />
        
        <ProfileButton
          icon={LocalShippingIcon}
          title="ENTREGADOR"
          subtitle="FAZER ENTREGAS E GANHAR RENDA"
          color={tokens.colors.courier}
          onClick={() => navigate('/register/courier')}
        />
      </Box>

      <Box sx={{ mt: 'auto', pt: 4, pb: 4, textAlign: 'center' }}>
        <Button 
          variant="text" 
          onClick={() => navigate('/login')}
          sx={{ mb: 1, fontWeight: 'bold', color: tokens.colors.text.primary }}
        >
          Já tenho conta
        </Button>
        <Box 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: 1, 
            cursor: 'pointer',
            mt: 2
          }}
          onClick={() => setShowHelp(true)}
        >
          <HelpIcon sx={{ color: tokens.colors.commerce }} fontSize="small" />
          <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Ajuda e Feedback
          </Typography>
        </Box>
      </Box>

      <Snackbar open={showHelp} autoHideDuration={4000} onClose={() => setShowHelp(false)}>
        <Alert severity="info" onClose={() => setShowHelp(false)}>
          Suporte indisponível nesta versão demonstrativa.
        </Alert>
      </Snackbar>
    </PageContainer>
  );
};
