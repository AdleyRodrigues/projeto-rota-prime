export const tokens = {
  colors: {
    customer: '#2962ff', // Azul Vibrante
    commerce: '#ff6d00', // Laranja
    courier: '#1e3a8a',  // Azul Escuro
    admin: '#8b5cf6',    // Roxo
    background: '#f1f5f9', // Cinza claro (fundo desktop)
    surface: '#ffffff',    // Branco (fundo app)
    text: {
      primary: '#0f172a',
      secondary: '#64748b'
    }
  },
  layout: {
    mobileMaxWidth: 430,
    desktopPreviewMaxWidth: 430,
    headerHeight: 64,
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    button: 16,
    card: 16,
  },
  shadows: {
    card: '0px 4px 20px rgba(0, 0, 0, 0.05)',
    header: '0px 2px 10px rgba(0, 0, 0, 0.03)',
  }
};

export type ProfileType = 'customer' | 'commerce' | 'courier' | 'admin';

export const getProfileColor = (profile?: ProfileType) => {
  switch (profile) {
    case 'commerce': return tokens.colors.commerce;
    case 'admin': return tokens.colors.admin;
    case 'courier': return tokens.colors.courier;
    case 'customer':
    default:
      return tokens.colors.customer;
  }
};
