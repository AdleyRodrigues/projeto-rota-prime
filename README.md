<div align="center">
  <img src="./public/vite.svg" width="80" alt="Logo">
  <h1>📦 Rota Prime</h1>
  <p><strong>Front-end acadêmico mobile-first para um sistema de logística inteligente local.</strong><br>Conectando Clientes, Comércios, Entregadores e Administração.</p>
</div>

---

## 🛠️ Tecnologias Utilizadas

Este projeto foi forjado utilizando o ecosistema React moderno:

* ⚛️ **React**
* 📘 **TypeScript** (Strict Mode)
* ⚡ **Vite**
* 📦 **PNPM** (Gerenciador de pacotes oficial)
* 🎨 **Material UI (MUI)** (Design System)
* 🛣️ **React Router DOM**
* 🐻 **Zustand** (Estado Global)
* 📝 **React Hook Form** + **Zod**
* 📊 **Recharts**

---

## ⚙️ Pré-Requisitos

Antes de iniciar, certifique-se de ter instalado em sua máquina:
* Node.js (versão 18+)
* **PNPM** (NPM e Yarn foram desabilitados intencionalmente no repositório).

---

## 🚀 Como Executar Localmente

**1. Clone e instale as dependências:**
```bash
pnpm install
```

**2. Inicie o servidor de desenvolvimento (HMR):**
```bash
pnpm dev
```

**3. Para gerar a build de produção (e testar o TypeScript):**
```bash
pnpm build
```

**4. Para visualizar a build de produção localmente:**
```bash
pnpm preview
```

---

## 🔑 Acesso de Testes (Usuários Mockados)

Para validar cada um dos 4 perfis, utilize os e-mails abaixo na tela de login.  
> [!TIP]
> A senha é fictícia. Você pode digitar **qualquer senha com 6 ou mais caracteres** para entrar.

* 🧑‍🦱 **Cliente:** `luan@cliente.com`
* 🏪 **Comércio:** `contato@mercadocentral.com`
* 🛵 **Entregador:** `ana@entregadora.com`
* 👔 **Admin:** `admin@rotaprime.com`

---

## 🗺️ Visão Geral das Rotas

O sistema foi estruturado em **5 grandes blocos** navegacionais:

1. **Público/Auth**: Splash Screen, Login, Escolha de Perfil, Cadastros.
2. **Jornada do Cliente**: Home, Solicitar Frete, Rastreamento Ativo, Pontos Prime.
3. **Jornada do Comércio**: Painel B2B, Geração de Remessas (avulsas/lote), Gráficos.
4. **Jornada do Entregador**: Telas Operacionais, Fluxo de Viagem, Extrato Financeiro.
5. **Jornada Admin**: Visão panorâmica, Usuários da Plataforma, Controle Global.

---

## 📚 Documentação Técnica Acadêmica

O guia completo com o detalhamento das decisões técnicas, escopos e arquitetura pode ser encontrado na pasta `/docs`:

* 📖 [Visão Geral, Limites e MVP](./docs/01-visao-geral.md)
* 🏗️ [Arquitetura e Fluxo de Dados (Mermaid)](./docs/02-arquitetura.md)
* 🧭 [Fluxos do App e Tabela de Rotas](./docs/03-fluxos-e-rotas.md)

---

## ⚠️ Observações de Avaliação (Disclaimer Acadêmico)

> [!IMPORTANT]
> - Este é um **projeto exclusivamente acadêmico**, focado em UI/UX, Componentização e Lógica Front-end.
> - **Todos os dados são mockados localmente** e manipulados em memória através do Zustand.
> - **NÃO POSSUI** Backend real, Integração com Mapas, Banco de Dados, ou Gateway de Pagamentos.
> - O projeto não conta com deploy configurado (Vercel/Netlify), sendo seu uso voltado estritamente para avaliação da **build local**.

---

## 🎒 Como entregar ao professor

Para realizar a entrega do projeto em formato ZIP, siga estas orientações:

* **Não enviar** a pasta `node_modules`.
* **Não enviar** a pasta `dist` (a menos que o professor peça explicitamente).
* Enviar a pasta do projeto contendo os arquivos essenciais: `package.json`, `pnpm-lock.yaml`, `src`, `public`, `docs` e `README.md`.
* O professor deve extrair e rodar sequencialmente:
  ```bash
  pnpm install
  pnpm dev
  ```
* Para validar que não há erros de tipagem e que a compilação funciona:
  ```bash
  pnpm build
  ```
