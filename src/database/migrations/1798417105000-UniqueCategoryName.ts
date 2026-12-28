import { MigrationInterface, QueryRunner } from 'typeorm';

export class UniqueCategoryName1798417105000 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE categories ADD CONSTRAINT uq_categories_name UNIQUE (name);
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE categories DROP CONSTRAINT uq_categories_name;
    `);
  }
}
