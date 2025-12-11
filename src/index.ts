import "reflect-metadata";
import dotenv from "dotenv";
dotenv.config();
import app from "./app";
import { AppDataSource } from "./ormconfig";
const port = Number(process.env.PORT || 3000);

AppDataSource.initialize()
  .then(async () => {
    const server = app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
    const { initSocket } = await import("./modules/sockets/socket");
    initSocket(server);
  })
  .catch((err) => {
    console.error("DB init error", err);
  });
