import { Router, Request, Response, NextFunction } from "express";
import { AppDataSource } from "../../ormconfig";
import { Restaurant } from "./restaurant.entity";
import { MenuItem } from "./menu.entity";
import { AppError } from "../../common/errors/app-error";
import { upload } from "../../middleware/upload";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { s3 } from "../../config/s3";

const router = Router();

router.post("/:id/menu", upload.single("image"), async (req: Request, res: Response, next) => {
  try {
    const { id } = req.params;

    const restaurantRepo = AppDataSource.getRepository(Restaurant);
    const restaurant = await restaurantRepo.findOne({ where: { id } });

    if (!restaurant) throw new AppError("Restaurant not found", 404);

    // Prepare image upload if present
    let imageUrl: string | undefined = undefined;

    if (req.file) {
      const file = req.file;

      const fileKey = `menu/${Date.now()}-${file.originalname}`;

      await s3.send(
        new PutObjectCommand({
          Bucket: process.env.AWS_BUCKET!,
          Key: fileKey,
          Body: file.buffer,
          ContentType: file.mimetype,
        })
      );

      imageUrl = `https://${process.env.AWS_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileKey}`;
    }

    // Save menu item
    const menuRepo = AppDataSource.getRepository(MenuItem);
    const item = menuRepo.create({
      name: req.body.name,
      price: req.body.price,
      restaurant,
      imageUrl,
    });

    const saved = await menuRepo.save(item);

    res.json({ success: true, item: saved });
  } catch (err) {
    next(err);
  }
});

export default router;
