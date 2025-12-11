import { Server as HttpServer } from "http";
import { Server, Socket } from "socket.io";
let io: Server;
export function initSocket(server: HttpServer) {
  io = new Server(server, { cors: { origin: "*" } });
  io.on("connection", (socket: Socket) => {
    console.log("socket connected", socket.id);
    socket.on("joinOrderRoom", (orderId: string) => {
      socket.join(`order_${orderId}`);
    });
    socket.on("disconnect", () => console.log("socket disconnected", socket.id));
  });
}
export function emitOrderUpdate(orderId: string, payload: any) {
  if (!io) return;
  io.to(`order_${orderId}`).emit("orderUpdated", payload);
}
