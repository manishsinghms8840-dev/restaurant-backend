import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { MenuItem } from "./menu.entity";
@Entity()
export class Restaurant {
  @PrimaryGeneratedColumn("uuid")
  id: string;
  @Column()
  name: string;
  @Column({ nullable: true })
  description?: string;
  @OneToMany(() => MenuItem, (m) => m.restaurant)
  menu: MenuItem[];
}
