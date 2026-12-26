import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('suppliers')
export class SupplierEntity {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ name: 'name', length: 150, nullable: false })
  name: string;

  @Column({ name: 'cnpj', length: 14, nullable: false, unique: true })
  cnpj: string;

  @Column({ name: 'email', length: 255, nullable: false, unique: true })
  email: string;

  @Column({ name: 'phone', length: 20, nullable: false })
  phone: string;
}