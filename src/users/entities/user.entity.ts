import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ name: 'name', length: 50, nullable: false })
  name: string;

  @Column({ name: 'email', length: 100, nullable: false, unique: true })
  email: string;

  @Column({ name: 'password_hash', length: 255, nullable: false })
  password: string;

  @Column({ name: 'role', length: 255, nullable: true })
  role: string;

}