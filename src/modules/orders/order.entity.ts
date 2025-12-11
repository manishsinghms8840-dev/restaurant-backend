import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { User } from "../users/user.entity";
export type OrderStatus = "PENDING" | "PREPARING" | "READY" | "DELIVERED";
@Entity()
export class Order {
  @PrimaryGeneratedColumn("uuid")
  id: string;
  @Column("jsonb")
  items: { menuItemId: string; qty: number; price: number }[];
  @Column("decimal", { precision: 10, scale: 2 })
  amount: number;
  @Column({ type: "varchar", default: "PENDING" })
  status: OrderStatus;
  @ManyToOne(() => User)
  customer: User;
  @Column({ type: "varchar", nullable: true })
  paymentStatus?: "SUCCESS" | "FAILED";
}
