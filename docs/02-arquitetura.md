<div align="center">
  <h1>🏗️ Arquitetura do Projeto</h1>
  <p><strong>Decisões Técnicas, Stack e Organização</strong></p>
</div>

---

## 🛠️ Stack Utilizada

A fundação do **Rota Prime** foi construída utilizando o estado da arte do ecossistema React.

| Categoria | Tecnologia | Justificativa |
|---|---|---|
| **Core** | `React` + `TypeScript` | Componentização declarativa e segurança de tipagem forte. |
| **Build & Tooling** | `Vite` + `PNPM` | HMR super-rápido, build otimizado e gestão de pacotes eficiente. |
| **Roteamento** | `React Router DOM` | SPA Navigation sem recarregamentos, com aninhamento de layouts. |
| **Estilização** | `Material UI (MUI)` | Design System robusto para acelerar a criação da UI Mobile-first. |
| **Estado Global** | `Zustand` | Gerenciamento de estado direto, limpo e sem o boilerplate do Redux. |
| **Formulários** | `React Hook Form` + `Zod` | Validação complexa de schemas e alta performance. |
| **Data Viz** | `Recharts` | Gráficos limpos e responsivos para o painel Admin e Comércio. |

---

## 📂 Organização por Camadas

A estrutura foi desenhada seguindo a arquitetura orientada a **Features (Feature-Sliced Design simplificado)**.

```mermaid
flowchart TD
    SRC[src] --> APP[app]
    SRC --> COMPONENTS[components]
    SRC --> FEATURES[features]
    SRC --> DATA[data/mocks]
    SRC --> SERVICES[services/mockApi]
    SRC --> STORE[store]
    
    APP --> Router[router.tsx]
    APP --> Tokens[tokens.ts]
    
    COMPONENTS --> Section[SectionCard]
    COMPONENTS --> Button[PrimaryButton]
    
    FEATURES --> Customer[customer]
    FEATURES --> Commerce[commerce]
    FEATURES --> Courier[courier]
    FEATURES --> Admin[admin]
    
    STORE --> StoreFile[appStore.ts]
```

- **`src/app`**: Coração global (Configurações, Temas e Roteador principal).
- **`src/components`**: Peças de LEGO reutilizáveis e agnósticas a regras de negócio.
- **`src/features`**: Onde a mágica acontece. Código agrupado por domínio/ator (Cliente, Entregador, etc).
- **`src/data/mocks`**: JSONs/Arrays estáticos alimentando a aplicação na ausência do backend.
- **`src/services/mockApi.ts`**: Camada que forja uma API assíncrona, simulando latência e erros via Promises.
- **`src/store`**: Zustand Store para dados compartilhados globalmente.

---

## 🧠 Decisões Técnicas Fundamentais

> [!TIP]
> **Mobile-First Real**  
> Todo o layout e UX foram desenhados primeiramente para smartphones. No desktop, o aplicativo flutua centralizado simulando o visor de um celular.

1. **Estado "Falso" Consistente**: O Zustand mantém modificações em memória (como "Entregas em Rota") para que as simulações sejam fiéis durante a sessão.
2. **Componentes Padrão (Tokens)**: Utilizamos constantes de design (Cores e Espaçamentos centralizados em `tokens.ts`) ao longo de todos os componentes MUI, para garantir uma identidade visual coesa.
3. **Página Única de Simulação**: Evitamos a fragmentação. Se a rota precisa de um *fetch*, o `mockApi` retorna a requisição simulada em até 500ms para emular um comportamento real.

---

## 🗺️ Diagrama de Arquitetura

Como os dados fluem estruturalmente na aplicação:

```mermaid
flowchart TD
    subgraph UI Layer
      User[Usuário] --> Router[React Router]
      Router --> Layout[MobileAppLayout]
      Layout --> Features[Features por perfil]
      Features --> Components[MUI Components]
    end

    subgraph Data Layer
      Features <--> Store[Zustand Store]
      Store <--> MockApi[Mock API]
      MockApi <--> Mocks[(Local Mocks)]
    end

    style User fill:#f9f,stroke:#333,stroke-width:2px
    style Store fill:#bbf,stroke:#333,stroke-width:2px
```

---

## 🔄 Fluxo de Comunicação (Mockado)

Como não temos backend real, aplicamos um padrão de **Interceptação Simples**. 
A tela nunca conversa com o Mock diretamente, ela passa pela "API" e pela "Store".

```mermaid
sequenceDiagram
    participant P as Tela (React)
    participant S as Zustand (Store)
    participant A as MockApi
    participant M as Base de Mocks

    P->>S: 1. Dispara Ação (Ex: criarEnvio)
    S->>A: 2. Chama Endpoint Falso
    A->>M: 3. Consulta Base Local
    M-->>A: 4. Retorna dados
    A-->>S: 5. Retorna Promise resolvendo os dados (Delay 500ms)
    S-->>P: 6. Atualiza o Estado UI (Re-render)
```

👉 **[Ir para 03 - Fluxos e Rotas](./03-fluxos-e-rotas.md)**
