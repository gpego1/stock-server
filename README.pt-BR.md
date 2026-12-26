# Stock Server

[English](README.md) | **Português**

API REST de um sistema simples de controle de estoque, criada para praticar desenvolvimento fullstack. Ela gerencia produtos, categorias, fornecedores e usuários.

> **Em desenvolvimento:** a API ainda não tem autenticação, então não a exponha publicamente. As movimentações de estoque existem no banco, mas ainda não têm endpoints.

## Tecnologias

NestJS 12, TypeScript, TypeORM, PostgreSQL 19, Vitest e Docker Compose.

## Como rodar

Você precisa do Node.js 24 e do Docker.

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie um arquivo `.env` na raiz do projeto:

   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=stock
   DB_PASSWORD=troque-esta-senha
   DB_NAME=db_stock
   DB_ADMIN_EMAIL=admin@example.com
   ```

3. Suba o PostgreSQL e o pgAdmin:

   ```bash
   docker compose up -d
   ```

4. Crie as tabelas:

   ```bash
   npm run migration:run
   ```

5. Inicie a API:

   ```bash
   npm run start:dev
   ```

A API roda em `http://localhost:3000`. Defina `PORT` para usar outra porta. O pgAdmin roda em `http://localhost:8081`; para conectá-lo ao banco, use `postgres` como host.

## Endpoints

| Recurso | Rotas |
| --- | --- |
| Produtos | `GET /products`, `GET /products/:id`, `POST /products`, `PUT /products/:id`, `DELETE /products/:id` |
| Categorias | `GET /categories`, `GET /categories/:id`, `GET /categories/name/:name`, `POST /categories`, `PUT /categories/:id`, `DELETE /categories/:id` |
| Fornecedores | `GET /suppliers`, `GET /suppliers/:id`, `POST /suppliers`, `PUT /suppliers/:id`, `DELETE /suppliers/:id` |
| Usuários | `GET /users`, `GET /users/:id`, `POST /users`, `PUT /users/:id`, `DELETE /users/:id` |

Um produto precisa de uma categoria e de um fornecedor já cadastrados. Exemplo de body para `POST /products`:

```json
{
  "name": "Teclado",
  "price": 150.5,
  "minimumStock": 5,
  "active": true,
  "categoryId": 1,
  "supplierId": 1
}
```

Registros em uso não podem ser excluídos: a API responde `409 Conflict`.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run start:dev` | Inicia a API e recarrega a cada mudança |
| `npm run build` | Compila o projeto em `dist` |
| `npm run lint` | Verifica o código com o oxlint |
| `npm test` | Roda os testes unitários |
| `npm run migration:create -- src/database/migrations/Nome` | Cria uma migration vazia |
| `npm run migration:run` | Aplica as migrations pendentes |
| `npm run migration:revert` | Reverte a última migration |
| `npm run migration:show` | Lista as migrations e o status de cada uma |

Reverter a `InitialSchema` apaga todas as tabelas e os dados.

## CI

Cada push na `dev` roda lint, build e testes no GitHub Actions. Se tudo passar, a `main` é atualizada para o mesmo commit.
