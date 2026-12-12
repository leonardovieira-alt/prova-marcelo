# Sistema de Gerenciamento de Produtos e Estoque

**Avaliação Final – Desenvolvimento de Interfaces de Usuário para Web**

**Estudante:**

Nome: Leonardo Delfino Vieira
RA: 25000296

## Descrição

Single Page Application (SPA) para cadastro, consulta, edição e exclusão de produtos, com controle básico de estoque. Consome uma API RESTful simulada com JSON Server.

### Funcionalidades

- CRUD completo de produtos (GET, POST, PATCH, DELETE em `/produtos`)
- Validação de formulário (nome ≥ 3, descrição ≥ 10, categoria, preço > 0, quantidade inteira ≥ 0, SKU) e **SKU único**
- Listagem em tabela (cartões em smartphones), busca por nome e filtro por categoria
- Página de detalhes (`/produtos/:id`) com mensagem de "registro não encontrado"
- Indicadores: total de produtos, soma de unidades e produtos com estoque baixo (< 5), atualizados após cadastro, edição e exclusão
- Estados: carregamento, sucesso, erro (HTTP/conexão), vazio e bloqueio de envios repetidos
- Confirmação antes de excluir
- Layout responsivo (desktop, tablet e smartphone)

## Tecnologias

React 18 · TypeScript · Vite · React Router · Fetch API · JSON Server (1.0.0-beta.3) · CSS puro

## Instalação e execução

Requisitos: Node.js 18+.

```bash
npm install
cp .env.example .env
npm start
```

Ou em dois terminais separados:

```bash
npm run api
npm run dev
```

## Configuração da API

A URL é definida pela variável de ambiente `VITE_API_URL` (arquivo `.env`):

```
VITE_API_URL=http://localhost:3001
```

O arquivo `db.json` contém os dados iniciais (coleção `produtos`, `id` como string).

| Operação | Método | Endpoint |
|---|---|---|
| Listar | GET | /produtos |
| Consultar | GET | /produtos/:id |
| Cadastrar | POST | /produtos |
| Atualizar | PATCH | /produtos/:id |
| Excluir | DELETE | /produtos/:id |

## Estrutura do projeto

```
src/
  types/       Interfaces TypeScript (Produto, formulário, indicadores)
  services/    api.ts (fetch + tratamento de erros) e produtoService.ts
  hooks/       Custom Hooks: useProdutos, useProduto
  context/     ToastContext (mensagens de sucesso/erro compartilhadas)
  components/  Componentes reutilizáveis e tipados
  pages/       Páginas: Lista, Cadastro, Edição, Detalhes, 404
  utils/       Validação e formatação
```

## Scripts

- `npm start` – API + frontend
- `npm run api` – JSON Server
- `npm run dev` – frontend em modo desenvolvimento
- `npm run build` – verificação TypeScript e build de produção
