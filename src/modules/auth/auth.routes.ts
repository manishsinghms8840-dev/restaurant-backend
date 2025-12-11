import { Router, Request, Response } from "express";988
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../../ormconfig";
import { User } from "../users/user.entity";
import { AppError } from "../../common/errors/app-error";9
const router = Router();
router.post("/register", async (req: Request, res: Response, next) => {
  try {
    const repo = AppDataSource.getRepository(User);
    const { email, password, name, role } = req.body;
    if (!email || !password) throw new AppError("Email and password required", 400);
    const exists = await repo.findOneBy({ email });
    if (exists) throw new AppError("User exists", 400);
    const hashed = await bcrypt.hash(password, 10);
    const user = repo.create({ email, password: hashed, name, role });
    await repo.save(user);
    res.json({ success: true, user: { id: user.id, email: user.email, role: user.role } });
  } catch (err) { next(err); }
});
router.post("/login", async (req: Request, res: Response, next) => {
  try {
    const repo = AppDataSource.getRepository(User);
    const { email, password } = req.body;
    if (!email || !password) throw new AppError("Email and password required", 400);
    const user = await repo.findOneBy({ email });
    if (!user) throw new AppError("Invalid credentials", 401);
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw new AppError("Invalid credentials", 401);
    const secret: string = process.env.JWT_SECRET || "secret";
    const token = jwt.sign({ userId: user.id, role: user.role }, secret, { expiresIn: process.env.JWT_EXPIRES_IN || "1h" } as jwt.SignOptions);
    res.json({ success: true, token });
  } catch (err) { next(err); }
});
router.get("/me", async (req: Request, res: Response, next) => {
  try {
    const auth = req.headers.authorization;
    if (!auth) throw new AppError("Not authenticated", 401);
    const token = auth.replace("Bearer ", "");
    const payload: any = jwt.verify(token, process.env.JWT_SECRET || "secret");
    const repo = AppDataSource.getRepository(User);
    const user = await repo.findOneBy({ id: payload.userId });
    if (!user) throw new AppError("User not found", 404);
    res.json({ success: true, user: { id: user.id, email: user.email, role: user.role } });
  } catch (err) { next(err); }
});
export default router;
