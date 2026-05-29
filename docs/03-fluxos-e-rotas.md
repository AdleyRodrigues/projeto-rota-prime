<div align="center">
  <h1>🚦 Fluxos e Rotas</h1>
  <p><strong>Mapeamento das Jornadas de Usuário do Rota Prime</strong></p>
</div>

---

## 🧭 Fluxo Geral de Autenticação

Como a plataforma intercepta e direciona os usuários recém-chegados:

```mermaid
flowchart TD
    Start((📱 Início)) --> Splash[Tela Splash]
    Splash --> Login[Login Simulado]
    Login --> Profile{Perfil Selecionado?}
    
    Profile -->|"luan@cliente.com"| Customer[Área Cliente]
    Profile -->|"contato@..."| Commerce[Área Comércio]
    Profile -->|"ana@entregadora"| Courier[Área Entregador]
    Profile -->|"admin@rotaprime"| Admin[Área Admin]
```

---

## 🛒 Fluxo: Cliente

Focado em criar pedidos avulsos e acompanhar o rastreio visual.

```mermaid
flowchart TD
    Home[🏠 Home Cliente] --> Create[📦 Criar Entrega]
    Create --> Tracking[📍 Rastreamento]
    
    Tracking --> Status{Status atual}
    Status -->|Passo 1| Collected[Coletado]
    Status -->|Passo 2| InRoute[Em rota]
    Status -->|Passo 3| Nearby[A 1km]
    Status -->|Finalizado| Delivered[Entregue]
    
    Delivered -.-> Review[⭐ Avaliar Entregador]
```

---

## 🏬 Fluxo: Comércio

Focado no envio em escala e monitoramento de desempenho.

```mermaid
flowchart TD
    Dashboard[📊 Painel Comércio] --> CreateShipment[➕ Criar Envio]
    Dashboard --> History[📜 Histórico Geral]
    Dashboard --> Reports[📈 Relatórios Financeiros]
    Dashboard --> Batch[🚚 Coleta em Lote]
    
    CreateShipment -.-> ShipmentCreated([Envio criado na Store])
    Batch -.-> PickupScheduled([Agendamento salvo])
```

---

## 🛵 Fluxo: Entregador

A jornada real na rua. Execução da rota guiada e captura de assinatura.

```mermaid
flowchart TD
    Dashboard[🏍️ Painel Entregador] --> Route[🗺️ Rota em Andamento]
    Route --> StartRoute[▶️ Iniciar Parada]
    
    StartRoute --> Proof[📸 Foto / ✍️ Assinatura]
    Proof --> Confirm[✅ Confirmar Entrega]
    
    Confirm --> Next{Próxima parada?}
    Next -->|Sim| Route
    Next -->|Não| Finished((🎉 Rota Concluída))
```

---

## 👔 Fluxo: Admin

Visão macro do negócio para tomadas de decisão.

```mermaid
flowchart TD
    AdminDashboard[👑 Painel Global] --> Users[👥 Gestão de Usuários]
    AdminDashboard --> Deliveries[📦 Monitoramento de Entregas]
    AdminDashboard --> PrimePoints[🏪 Pontos Prime]
    
    Users -.-> UserList[Tabela e Filtros por Perfil]
    Deliveries -.-> DeliveryList[Controle de Status Geral]
    PrimePoints -.-> PrimePointList[Visão dos Mini-Centros]
```

---

## 🗺️ Mapa Geral de Navegação

Abaixo está o mapeamento completo das conexões entre todas as telas, mostrando os caminhos e possibilidades de navegação em todo o sistema.

```mermaid
flowchart TD
    %% Nós principais de entrada
    Splash([📱 Splash]) --> ProfileSelection([👤 Seleção de Perfil])
    Splash --> Login([🔑 Login])
    ProfileSelection --> Login
    ProfileSelection --> RegCustomer([📝 Cadastro Cliente])
    ProfileSelection --> RegCommerce([📝 Cadastro Comércio])
    ProfileSelection --> RegCourier([📝 Cadastro Entregador])

    %% Ações de Login e Cadastro (sucesso)
    Login -.->|Perfil Cliente| CustomerHome
    Login -.->|Perfil Comércio| CommerceDashboard
    Login -.->|Perfil Entregador| CourierDashboard
    Login -.->|Perfil Admin| AdminDashboard
    
    RegCustomer -.-> CustomerHome
    RegCommerce -.-> CommerceDashboard
    RegCourier -.-> CourierDashboard

    %% ÁREA DO CLIENTE
    subgraph Cliente [Jornada do Cliente]
        CustomerHome([🏠 Home Cliente]) --> CreateDelivery([📦 Criar Entrega])
        CustomerHome --> Tracking([📍 Rastreamento])
        CustomerHome --> PrimePoints([🏪 Pontos Prime])
        CreateDelivery --> CustomerHome
        Tracking --> ReviewModal([⭐ Avaliar Entregador])
        ReviewModal --> CustomerHome
    end

    %% ÁREA DO COMÉRCIO
    subgraph Comercio [Jornada do Comércio]
        CommerceDashboard([📊 Dashboard Comércio]) --> CreateShipment([➕ Criar Envio])
        CommerceDashboard --> CommerceHistory([📜 Histórico])
        CommerceDashboard --> CommerceReports([📈 Relatórios])
        CommerceDashboard --> BatchPickup([🚚 Coleta em Lote])
        CreateShipment --> CommerceDashboard
        BatchPickup --> CommerceDashboard
    end

    %% ÁREA DO ENTREGADOR
    subgraph Entregador [Jornada do Entregador]
        CourierDashboard([🏍️ Dashboard Entregador]) --> RouteInProgress([🗺️ Rota em Andamento])
        CourierDashboard --> Earnings([💰 Meus Ganhos])
        CourierDashboard --> Reviews([⭐ Minhas Avaliações])
        RouteInProgress -->|Fim da Rota| CourierDashboard
    end

    %% ÁREA DO ADMIN
    subgraph Admin [Jornada do Administrador]
        AdminDashboard([👑 Dashboard Admin]) --> AdminUsers([👥 Usuários])
        AdminDashboard --> AdminDeliveries([📦 Entregas])
        AdminDashboard --> AdminPrimePoints([🏪 Pontos Prime Admin])
    end

    %% Saída do Sistema
    CustomerHome -.->|Logout| ProfileSelection
    CommerceDashboard -.->|Logout| ProfileSelection
    CourierDashboard -.->|Logout| ProfileSelection
    AdminDashboard -.->|Logout| ProfileSelection
```

---

## 📋 Tabela Oficial de Rotas (Mapeamento Completo)

> [!NOTE]
> Todas as rotas abaixo foram implementadas utilizando o `react-router-dom` moderno (createBrowserRouter).

| 🔗 Rota | 👤 Perfil | 🖥️ Tela | 📝 Descrição |
|---|---|---|---|
| `/` | Público | **Splash** | Ponto de entrada e branding do aplicativo. |
| `/login` | Público | **Login** | Acesso fake via contas pré-definidas. |
| `/profile-selection` | Público | **Seleção de Perfil** | Para usuários não logados escolherem onde se cadastrar. |
| `/register/customer` | Público | **Cadastro Cliente** | Fluxo de onboarding do cliente. |
| `/register/commerce` | Público | **Cadastro Comércio** | Fluxo de onboarding do lojista. |
| `/register/courier` | Público | **Cadastro Entregador** | Fluxo de onboarding do parceiro logístico. |
| `/customer/home` | Cliente | **Home Cliente** | Ações principais e entregas ativas. |
| `/customer/create-delivery` | Cliente | **Criar Entrega** | Formulário de despacho avulso. |
| `/customer/tracking/:id` | Cliente | **Rastreamento** | Timeline simplificada (sem mapa real). |
| `/customer/prime-points` | Cliente | **Pontos Prime** | Onde buscar/deixar encomendas de forma otimizada. |
| `/commerce/dashboard` | Comércio | **Dashboard** | Visão central do lojista (ganhos, atalhos, pendências). |
| `/commerce/create-shipment` | Comércio | **Criar Envio** | Cadastro de pacote com frete dinâmico. |
| `/commerce/history` | Comércio | **Histórico** | Tabela unificada das remessas do lojista. |
| `/commerce/reports` | Comércio | **Relatórios** | Dashboard Recharts com insights operacionais. |
| `/commerce/batch-pickup` | Comércio | **Coleta em Lote** | Agendamento massivo de despachos pendentes. |
| `/courier/dashboard` | Entregador | **Dashboard** | Resumo financeiro do dia e Rota atual. |
| `/courier/route` | Entregador | **Rota em Andamento** | Tela operacional, simulando fluxo da rua. |
| `/courier/earnings` | Entregador | **Meus Ganhos** | Extrato de repasses e opção (fake) de saque PIX. |
| `/courier/reviews` | Entregador | **Minhas Avaliações** | Média de estrelas, depoimentos e dicas. |
| `/admin/dashboard` | Admin | **Dashboard** | Big Picture da Startup Logística. |
| `/admin/users` | Admin | **Usuários** | Listagem cruzada (Cliente/Comércio/Entregador). |
| `/admin/deliveries` | Admin | **Entregas Gerais** | Central de monitoramento global. |
| `/admin/prime-points` | Admin | **Pontos Prime** | Controle da infraestrutura parceira. |
| `/preview` | Dev | **Preview Visual** | (Exclusivo para desenvolvimento) Demonstração do Design System. |

👉 **[Voltar ao Início](../README.md)**
