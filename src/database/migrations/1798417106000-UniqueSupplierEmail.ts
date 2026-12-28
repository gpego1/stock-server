import { MigrationInterface, QueryRunner } from 'typeorm';

export class UniqueSupplierEmail1798417106000 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE suppliers ADD CONSTRAINT uq_suppliers_email UNIQUE (email);
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE suppliers DROP CONSTRAINT uq_suppliers_email;
    `);
  }
}
