import { DataSource } from "typeorm";
import dotenv from "dotenv";
dotenv.config();
import { User } from "./modules/users/user.entity";
import { Restaurant } from "./modules/restaurants/restaurant.entity";
import { MenuItem } from "./modules/restaurants/menu.entity";
import { Order } from "./modules/orders/order.entity";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "db",
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "restaurant_db",
  synchronize: true,
  logging: false,
  entities: [User, Restaurant, MenuItem, Order],
});
