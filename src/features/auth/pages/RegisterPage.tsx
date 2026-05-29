import React, { useState } from 'react';
import { Box, TextField, CircularProgress, Snackbar, Alert, Typography, IconButton } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import PersonIcon from '@mui/icons-material/Person';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { PrimaryButton } from '../../../components/PrimaryButton/PrimaryButton';
import { registerSchema, type RegisterFormData } from '../schemas/authSchemas';
import { useAppStore } from '../../../store/appStore';
import { mockApi } from '../../../services/mockApi';
import { getRedirectByProfile } from '../utils/getRedirectByProfile';
import type { UserProfile } from '../../../types';
import { tokens, getProfileColor } from '../../../app/tokens';

// Componente customizado para os inputs conforme Figma
const FigmaInput = React.forwardRef(({ label, icon: Icon, ...props }: any, ref) => (
  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mb: 2 }}>
    <Typography sx={{ fontSize: '10px', fontWeight: 800, color: tokens.colors.text.primary, ml: 0.5 }}>
      {label.toUpperCase()}
    </Typography>
    <TextField 
      {...props} 
      inputRef={ref}
      variant="outlined" 
      InputProps={{
        endAdornment: Icon ? <Icon sx={{ color: 'text.secondary', fontSize: 20 }} /> : undefined,
      }}
      sx={{ 
        bgcolor: '#fff', 
        borderRadius: 2, 
        '& .MuiOutlinedInput-root': { borderRadius: 2 },
        '& .MuiInputBase-input': { padding: '12px 14px', fontSize: '14px' } 
      }} 
    />
  </Box>
));
FigmaInput.displayName = 'FigmaInput';


export const RegisterPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { register: storeRegister } = useAppStore();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  let profile: UserProfile = 'customer';
  let titleProfile = 'CLIENTE';
  let docLabel = 'CPF';
  let nameLabel = 'NOME COMPLETO';

  if (location.pathname.includes('/commerce')) {
    profile = 'commerce';
    titleProfile = 'COMÉRCIO';
    docLabel = 'CNPJ';
    nameLabel = 'NOME DO NEGÓCIO';
  } else if (location.pathname.includes('/courier')) {
    profile = 'courier';
    titleProfile = 'ENTREGADOR';
    docLabel = 'CPF';
  }

  const profileColor = getProfileColor(profile);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    setLoading(true);
    setErrorMsg('');
    try {
      const newUser = await mockApi.registerMock(profile, {
        name: data.name,
        email: data.email,
        phone: data.phone,
        address: data.address,
      });
      
      storeRegister(newUser);
      navigate(getRedirectByProfile(profile), { replace: true });
    } catch (error) {
      setErrorMsg('Erro ao realizar o cadastro.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer overlap={false} sx={{ display: 'flex', flexDirection: 'column', backgroundColor: 'transparent', boxShadow: 'none' }}>
      
      {/* Header Transparente */}
      <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, mb: 4, position: 'relative' }}>
        <IconButton onClick={() => navigate(-1)} sx={{ position: 'absolute', left: -10 }}>
          <ArrowBackIosNewIcon sx={{ fontSize: 20, color: tokens.colors.text.primary, strokeWidth: 2 }} />
        </IconButton>
        <Box sx={{ width: '100%', textAlign: 'center' }}>
          <Box 
            component="img" 
            src="/logo.png" 
            alt="Rota Prime Logo" 
            sx={{ maxWidth: 100, mb: 2, mx: 'auto' }} 
          />
          <Typography sx={{ fontSize: '12px', fontWeight: 800, color: tokens.colors.text.primary, letterSpacing: 1, lineHeight: 1 }}>
            CADASTRO
          </Typography>
          <Typography sx={{ fontSize: '22px', fontWeight: 900, color: profileColor, letterSpacing: 1 }}>
            {titleProfile}
          </Typography>
        </Box>
      </Box>

      {/* Avatar */}
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
        <Box sx={{ position: 'relative', width: 70, height: 70 }}>
          <Box sx={{ 
            width: '100%', height: '100%', borderRadius: '50%', 
            bgcolor: profileColor, display: 'flex', alignItems: 'center', justifyContent: 'center' 
          }}>
            <PersonIcon sx={{ color: '#fff', fontSize: 40 }} />
          </Box>
          <Box sx={{
            position: 'absolute', bottom: -2, right: -2,
            bgcolor: profileColor, borderRadius: '50%', width: 24, height: 24,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '2px solid #fff'
          }}>
            <CameraAltIcon sx={{ color: '#fff', fontSize: 14 }} />
          </Box>
        </Box>
        <Typography sx={{ fontSize: '9px', fontWeight: 700, mt: 1.5, color: tokens.colors.text.primary }}>
          ADICIONE UMA FOTO DE PERFIL
        </Typography>
      </Box>

      {/* Form */}
      <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column' }}>
        <FigmaInput
          label={nameLabel}
          placeholder="JOAO SILVA"
          {...register('name')}
          error={!!errors.name}
          helperText={errors.name?.message}
          disabled={loading}
        />
        <FigmaInput
          label="Telefone"
          placeholder="(27)1234-5678"
          {...register('phone')}
          error={!!errors.phone}
          helperText={errors.phone?.message}
          disabled={loading}
        />
        <FigmaInput
          label={docLabel}
          placeholder="000.000.000-50"
          {...register('document')}
          error={!!errors.document}
          helperText={errors.document?.message}
          disabled={loading}
        />
        {/* Usando Email provisoriamente no lugar de endereço só para manter o form igual, 
            mas o form tem email na real, e na foto do figma endereco toma lugar do email */}
        <FigmaInput
          label="E-mail"
          placeholder="seu@email.com"
          type="email"
          {...register('email')}
          error={!!errors.email}
          helperText={errors.email?.message}
          disabled={loading}
        />
        <FigmaInput
          label="Endereço"
          placeholder="RUA PRINCIPAL, 123 - CENTRO"
          {...register('address')}
          error={!!errors.address}
          helperText={errors.address?.message}
          disabled={loading}
        />
        <FigmaInput
          label="Senha"
          placeholder="******"
          type="password"
          icon={VisibilityOffIcon}
          {...register('password')}
          error={!!errors.password}
          helperText={errors.password?.message}
          disabled={loading}
        />

        <Box sx={{ mt: 3, pb: 4, display: 'flex', justifyContent: 'center' }}>
          <PrimaryButton 
            type="submit" 
            profile={profile} 
            disabled={loading}
            sx={{ width: '80%', borderRadius: 10, py: 1.5 }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'CADASTRAR'}
          </PrimaryButton>
        </Box>
      </Box>

      <Snackbar open={!!errorMsg} autoHideDuration={4000} onClose={() => setErrorMsg('')}>
        <Alert severity="error" onClose={() => setErrorMsg('')}>{errorMsg}</Alert>
      </Snackbar>
    </PageContainer>
  );
};
