<div align="center">
  <h1>📦 Rota Prime</h1>
  <p><strong>Logística Inteligente Local</strong></p>
</div>

---

## 🎯 Objetivo Geral

O objetivo deste projeto é implementar um **sistema logístico inovador** que conecta clientes, comércios e entregadores parceiros. Focamos em oferecer entregas rápidas, acessíveis e rastreáveis, projetadas especialmente para a dinâmica de **cidades pequenas e médias**.

---

## 🛠 Problema Resolvido

No ecossistema atual de logística regional, o **Rota Prime** atua diretamente para reduzir as seguintes fricções:

- ⏳ **Demora nas entregas**: Otimizando rotas para maior velocidade.
- 📍 **Falta de rastreamento**: Dando visibilidade ponta a ponta do pacote.
- 💸 **Altos custos operacionais**: Agrupando pedidos de forma inteligente.
- 🚜 **Dificuldade de atendimento**: Facilitando o acesso a áreas rurais e afastadas.
- 📉 **Baixa eficiência**: Melhorando a gestão de frotas descentralizadas.

---

## 📊 Escopo do Projeto

> [!NOTE]
> Este projeto é um MVP (Minimum Viable Product) focado na jornada do usuário e simulação visual da solução.

### ✅ Dentro do Escopo

- Aplicativo unificado com três perfis principais: **Cliente, Comércio e Entregador**.
- Sistema de *login* e cadastro simulados.
- Funcionalidades de solicitação e gerenciamento de envios.
- Rastreamento logístico simplificado (baseado em eventos/status).
- Mecanismo básico de agrupamento de rotas por região.
- Painel Administrativo gerencial simplificado.
- Sistema de avaliação de corridas/entregadores.
- **Pontos Prime**: Mini-centros de apoio comunitário.

### ❌ Fora do Escopo

- Integrações reais de Backend (API Node/Java/etc).
- Banco de Dados real (Postgres/MongoDB).
- Meios de pagamento reais (Stripe/Mercado Pago).
- Integração real com Mapas e Geolocalização (Google Maps/Mapbox em tempo real).
- Sistema de Push Notifications nativo.
- Frota logística própria e expansão multi-cidades.

> [!WARNING]  
> A atuação inicial simulada do aplicativo é restrita a apenas **uma cidade central**, não havendo lógica de roteamento multi-município.

---

## 👥 Perfis do Sistema

Toda a plataforma gira em torno de 4 atores fundamentais operando em harmonia.

### 🧑‍🦱 Cliente
*O consumidor final que precisa enviar e receber de forma ágil.*
- **Ações:** Enviar encomendas, rastrear pedidos, interagir com Pontos Prime e avaliar a experiência.

### 🏪 Comércio
*Os lojistas e vendedores que dependem da logística.*
- **Ações:** Criar remessas (avulsas ou lote), acessar o histórico, analisar relatórios de desempenho.

### 🛵 Entregador
*O parceiro logístico que faz a mágica acontecer nas ruas.*
- **Ações:** Seguir rotas agrupadas, confirmar entregas (com foto/assinatura), gerir os ganhos e avaliações.

### 👔 Administrador (Admin)
*O orquestrador do sistema.*
- **Ações:** Monitoramento global, gestão macro de usuários, suporte a entregas e administração dos Pontos Prime.

---

## 🌟 Grandes Diferenciais

| Recurso | Descrição |
|---------|-----------|
| **Rota Inteligente Comunitária** | Algoritmo lógico (aqui simulado) que agrupa remessas de uma mesma macro-região para poupar tempo e combustível. |
| **Pontos Prime** | Parcerias com estabelecimentos estratégicos (ex: farmácias) atuando como *lockers* de coleta e retirada flexíveis. |
| **Rastreamento Descomplicado** | Acompanhamento visual via *Status* (Em Rota, Coletado, Entregue) sem depender de ping constante de GPS, economizando bateria. |

---

> [!IMPORTANT]
> **Observação sobre o MVP:**  
> O projeto é primariamente um **Front-end Acadêmico** construído com *mocks* locais. Não há persistência permanente em servidores reais. Seu propósito principal é demonstrar, validar e documentar a viabilidade dos fluxos de experiência de usuário (UX).

👉 **[Ir para 02 - Arquitetura](./02-arquitetura.md)**
