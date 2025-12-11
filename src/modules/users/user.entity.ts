import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";
export type Role = "ADMIN" | "RESTAURANT_OWNER" | "CUSTOMER";
@Entity()
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;
  @Column({ unique: true })
  email: string;
  @Column()
  password: string;
  @Column({ nullable: true })
  name?: string;
  @Column({ type: "varchar", default: "CUSTOMER" })
  role: Role;
}
