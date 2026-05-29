import React from 'react';
import { Box, Typography } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { PageContainer } from '../../../components/PageContainer/PageContainer';
import { BackHeader } from '../../../components/BackHeader/BackHeader';
import { StatCard } from '../../../components/StatCard/StatCard';
import { SectionCard } from '../../../components/SectionCard/SectionCard';
import { tokens } from '../../../app/tokens';

const mockData = [
  { day: 'Seg', entregas: 12 },
  { day: 'Ter', entregas: 19 },
  { day: 'Qua', entregas: 15 },
  { day: 'Qui', entregas: 22 },
  { day: 'Sex', entregas: 28 },
  { day: 'Sáb', entregas: 35 },
  { day: 'Dom', entregas: 10 },
];

export const CommerceReportsPage: React.FC = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <BackHeader title="Relatórios" subtitle="Análise de desempenho" profile="commerce" />

      <PageContainer sx={{ flexGrow: 1, py: 3, pb: 10 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 4 }}>
          <StatCard label="Receita Mensal" value="R$ 4.250" profile="commerce" />
          <StatCard label="Entregas" value="141" profile="commerce" />
          <StatCard label="Avaliação Média" value="4.8" profile="commerce" />
          <StatCard label="Ticket Médio" value="R$ 18,50" profile="commerce" />
        </Box>

        <SectionCard title="Entregas por Dia">
          <Box sx={{ height: 200, mt: 2 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockData}>
                <XAxis dataKey="day" stroke={tokens.colors.text.secondary} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={tokens.colors.text.secondary} fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: tokens.colors.background }} />
                <Bar dataKey="entregas" fill={tokens.colors.commerce} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </SectionCard>

        <SectionCard title="Insights" sx={{ mt: 3 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>📍 Centro concentra maior volume</Typography>
              <Typography variant="caption" color="text.secondary">45% das suas entregas vão para esta região.</Typography>
            </Box>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>🚀 Expresso tem maior ticket médio</Typography>
              <Typography variant="caption" color="text.secondary">Entregas expressas geraram R$ 1.800 de receita.</Typography>
            </Box>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>🚜 Zona Rural com maior custo operacional</Typography>
              <Typography variant="caption" color="text.secondary">A taxa adicional de R$ 7,00 tem coberto bem os custos.</Typography>
            </Box>
          </Box>
        </SectionCard>
      </PageContainer>
    </Box>
  );
};
