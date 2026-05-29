import React, { useState } from 'react';
import { Box, Typography, TextField, Snackbar, Alert, CircularProgress, IconButton, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { PrimaryButton } from '../../../components/PrimaryButton/PrimaryButton';
import { loginSchema, type LoginFormData } from '../schemas/authSchemas';
import { useAppStore } from '../../../store/appStore';
import { mockApi } from '../../../services/mockApi';
import { getRedirectByProfile } from '../utils/getRedirectByProfile';
import type { User } from '../../../types';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAppStore();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    setErrorMsg('');
    try {
      // Tenta fazer login com a mockApi (procura o usuário nos mocks)
      let user: User;
      try {
        user = await mockApi.loginMock(data.email, data.password);
      } catch (err) {
        // Se o email não existir nos mocks, vamos simular que "criou" ou permitir acesso fake com perfil de cliente
        // Mas a regra diz: "Pode permitir login por qualquer e-mail preenchido, mas se o e-mail bater com usuário mockado, usar o usuário correspondente."
        user = {
          id: `fake-${Date.now()}`,
          name: 'Usuário Teste',
          email: data.email,
          phone: '(00) 00000-0000',
          address: 'Endereço Teste',
          profile: 'customer',
        };
      }
      
      login(user);
      navigate(getRedirectByProfile(user.profile), { replace: true });
    } catch (error) {
      setErrorMsg('Erro ao realizar login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer overlap={false} sx={{ display: 'flex', flexDirection: 'column' }}>
      <IconButton 
        onClick={() => navigate(-1)} 
        sx={{ position: 'absolute', top: 16, left: 16 }}
      >
        <ArrowBackIcon />
      </IconButton>
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box 
            component="img" 
            src="/logo.png" 
            alt="Rota Prime Logo" 
            sx={{ maxWidth: 160, mb: 4 }} 
          />
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
            Acesse sua conta
          </Typography>
        </Box>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="E-mail"
              type="email"
              fullWidth
              {...register('email')}
              error={!!errors.email}
              helperText={errors.email?.message}
              disabled={loading}
            />
            <TextField
              label="Senha"
              type="password"
              fullWidth
              {...register('password')}
              error={!!errors.password}
              helperText={errors.password?.message}
              disabled={loading}
            />

            <PrimaryButton type="submit" disabled={loading} sx={{ mt: 2 }}>
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Entrar'}
            </PrimaryButton>
          </Box>
        </form>

        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Não possui uma conta?
          </Typography>
          <Button 
            variant="text" 
            onClick={() => navigate('/')}
            disabled={loading}
            sx={{ mt: 1, fontWeight: 'bold' }}
          >
            Criar conta
          </Button>
        </Box>
      </Box>

      <Snackbar open={!!errorMsg} autoHideDuration={4000} onClose={() => setErrorMsg('')}>
        <Alert severity="error" onClose={() => setErrorMsg('')}>{errorMsg}</Alert>
      </Snackbar>
    </PageContainer>
  );
};
