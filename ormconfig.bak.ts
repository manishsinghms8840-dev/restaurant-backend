"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
const typeorm_1 = require("typeorm");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const user_entity_1 = require("./src/modules/users/user.entity");
const restaurant_entity_1 = require("./src/modules/restaurants/restaurant.entity");
const menu_entity_1 = require("./src/modules/restaurants/menu.entity");
const order_entity_1 = require("./src/modules/orders/order.entity");
exports.AppDataSource = new typeorm_1.DataSource({
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 5432),
    username: process.env.DB_USERNAME || "postgres",
    password: process.env.DB_PASSWORD || "postgres",
    database: process.env.DB_DATABASE || "restaurant_db",
    synchronize: true,
    logging: false,
    entities: [user_entity_1.User, restaurant_entity_1.Restaurant, menu_entity_1.MenuItem, order_entity_1.Order],
});
//# sourceMappingURL=ormconfig.js.map