# Stock Server

**English** | [Português](README.pt-BR.md)

REST API for a simple inventory control system, built to practice fullstack development. It manages products, categories, suppliers and users.

> **Work in progress:** the API has no authentication yet, so do not expose it publicly. Stock movements exist in the database but have no endpoints yet.

## Tech stack

NestJS 12, TypeScript, TypeORM, PostgreSQL 19, Vitest and Docker Compose.

## Getting started

You need Node.js 24 and Docker.

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=stock
   DB_PASSWORD=change-me
   DB_NAME=db_stock
   DB_ADMIN_EMAIL=admin@example.com
   ```

3. Start PostgreSQL and pgAdmin:

   ```bash
   docker compose up -d
   ```

4. Create the tables:

   ```bash
   npm run migration:run
   ```

5. Start the API:

   ```bash
   npm run start:dev
   ```

The API runs at `http://localhost:3000`. Set `PORT` to use another port. pgAdmin runs at `http://localhost:8081`; to connect it to the database, use `postgres` as the host.

## Endpoints

| Resource | Routes |
| --- | --- |
| Products | `GET /products`, `GET /products/:id`, `POST /products`, `PUT /products/:id`, `DELETE /products/:id` |
| Categories | `GET /categories`, `GET /categories/:id`, `GET /categories/name/:name`, `POST /categories`, `PUT /categories/:id`, `DELETE /categories/:id` |
| Suppliers | `GET /suppliers`, `GET /suppliers/:id`, `POST /suppliers`, `PUT /suppliers/:id`, `DELETE /suppliers/:id` |
| Users | `GET /users`, `GET /users/:id`, `POST /users`, `PUT /users/:id`, `DELETE /users/:id` |

A product needs an existing category and supplier. Example body for `POST /products`:

```json
{
  "name": "Keyboard",
  "price": 150.5,
  "minimumStock": 5,
  "active": true,
  "categoryId": 1,
  "supplierId": 1
}
```

Records in use cannot be deleted: the API answers `409 Conflict`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run start:dev` | Starts the API and reloads on changes |
| `npm run build` | Builds the project into `dist` |
| `npm run lint` | Checks the code with oxlint |
| `npm test` | Runs the unit tests |
| `npm run migration:create -- src/database/migrations/Name` | Creates an empty migration |
| `npm run migration:run` | Applies the pending migrations |
| `npm run migration:revert` | Reverts the last migration |
| `npm run migration:show` | Lists the migrations and their status |

Reverting `InitialSchema` drops every table and its data.

## CI

Every push to `dev` runs lint, build and tests on GitHub Actions. When they all pass, `main` is updated to the same commit.
