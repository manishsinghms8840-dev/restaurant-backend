import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
dotenv.config();
import authRoutes from "./modules/auth/auth.routes";
import restaurantRoutes from "./modules/restaurants/restaurant.routes";
import orderRoutes from "./modules/orders/order.routes";
import { errorHandler } from "./common/middlewares/error-handler";

const app = express();
app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => res.json({ success: true, message: "API is up" }));

app.use("/auth", authRoutes);
app.use("/restaurants", restaurantRoutes);
app.use("/orders", orderRoutes);

app.use(errorHandler);

export default app;
