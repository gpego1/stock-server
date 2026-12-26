import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1766750400000 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE categories (
        id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        name varchar(100) NOT NULL,
        description text
      );

      CREATE TABLE suppliers (
        id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        name varchar(150) NOT NULL,
        cnpj char(14) NOT NULL UNIQUE,
        phone varchar(20),
        email varchar(255),
        CONSTRAINT ck_suppliers_cnpj CHECK (cnpj ~ '^[A-Z0-9]{12}[0-9]{2}$')
      );

      CREATE TABLE users (
        id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        password_hash varchar(255) NOT NULL,
        name varchar(50) NOT NULL,
        email varchar(100) NOT NULL,
        role varchar(255),
        CONSTRAINT fk_users_email UNIQUE (email)
      );

      CREATE TABLE products (
        id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        code varchar(50) NOT NULL UNIQUE,
        name varchar(150) NOT NULL,
        price numeric(12,2) NOT NULL,
        minimum_stock integer NOT NULL DEFAULT 0,
        active boolean NOT NULL DEFAULT true,
        category_id integer NOT NULL REFERENCES categories (id) ON DELETE RESTRICT,
        supplier_id integer NOT NULL REFERENCES suppliers (id) ON DELETE RESTRICT,
        CONSTRAINT ck_products_price CHECK (price >= 0),
        CONSTRAINT ck_products_minimum_stock CHECK (minimum_stock >= 0)
      );
      CREATE INDEX ix_products_category_id ON products (category_id);
      CREATE INDEX ix_products_supplier_id ON products (supplier_id);

      CREATE TABLE stock_movements (
        id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        type varchar(3) NOT NULL,
        quantity integer NOT NULL,
        occurred_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
        note text,
        product_id integer NOT NULL REFERENCES products (id) ON DELETE RESTRICT,
        user_id integer NOT NULL REFERENCES users (id) ON DELETE RESTRICT,
        CONSTRAINT ck_stock_movements_type CHECK (type IN ('IN', 'OUT')),
        CONSTRAINT ck_stock_movements_quantity CHECK (quantity > 0)
      );
      CREATE INDEX ix_stock_movements_product_id ON stock_movements (product_id);
      CREATE INDEX ix_stock_movements_user_id ON stock_movements (user_id);

      CREATE VIEW product_stock AS
      SELECT
        p.id AS product_id,
        p.code,
        p.name,
        p.minimum_stock,
        COALESCE(SUM(CASE m.type WHEN 'IN' THEN m.quantity ELSE -m.quantity END), 0) AS current_stock,
        COALESCE(SUM(CASE m.type WHEN 'IN' THEN m.quantity ELSE -m.quantity END), 0) <= p.minimum_stock AS low_stock
      FROM products p
      LEFT JOIN stock_movements m ON m.product_id = p.id
      GROUP BY p.id;
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP VIEW product_stock;
      DROP TABLE stock_movements, products, users, suppliers, categories;
    `);
  }
}
