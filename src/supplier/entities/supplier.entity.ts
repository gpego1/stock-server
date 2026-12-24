import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('suppliers')
export class SupplierEntity {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ name: 'name', length: 30, nullable: false })
  name: string;

  @Column({ name: 'cnpj', length: 30, nullable: false, unique: true })
  cnpj: string;

  @Column({ name: 'email', length: 30, nullable: false, unique: true })
  email: string;

  @Column({ name: 'phone', length: 30, nullable: false })
  phone: string;
}