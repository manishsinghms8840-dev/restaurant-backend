import { Router, Request, Response, NextFunction } from "express";
import { AppDataSource } from "../../ormconfig";
import { Order } from "./order.entity";
import { User } from "../users/user.entity";
import { emitOrderUpdate } from "../sockets/socket";
import { AppError } from "../../common/errors/app-error";
const router = Router();
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { customerId, items } = req.body;
    if (!customerId || !items || !Array.isArray(items) || items.length === 0) throw new AppError("Invalid payload", 400);
    const userRepo = AppDataSource.getRepository(User);
    const user = await userRepo.findOneBy({ id: customerId });
    if (!user) throw new AppError("Customer not found", 404);
    const amount = items.reduce((s: number, it: any) => s + Number(it.price) * Number(it.qty), 0);
    const repo = AppDataSource.getRepository(Order);
    const order = repo.create({ items, amount, status: "PENDING", customer: user });
    const saved = await repo.save(order);
    const delay = 1000 + Math.floor(Math.random() * 2000);
    setTimeout(async () => {
      const success = Math.random() > 0.3;
      saved.paymentStatus = success ? "SUCCESS" : "FAILED";
      await repo.save(saved);
      emitOrderUpdate(saved.id, { status: saved.status, paymentStatus: saved.paymentStatus });
    }, delay);
    res.json({ success: true, order: saved });
  } catch (err) { next(err); }
});
router.put("/:id/status", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const repo = AppDataSource.getRepository(Order);
    const order = await repo.findOne({ where: { id } });
    if (!order) throw new AppError("Order not found", 404);
    order.status = status;
    const saved = await repo.save(order);
    emitOrderUpdate(saved.id, { status: saved.status });
    res.json({ success: true, order: saved });
  } catch (err) { next(err); }
});
router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const repo = AppDataSource.getRepository(Order);
    const order = await repo.findOne({ where: { id }, relations: ["customer"] });
    if (!order) throw new AppError("Order not found", 404);
    res.json({ success: true, order });
  } catch (err) { next(err); }
});
export default router;
