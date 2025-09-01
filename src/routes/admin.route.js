// routes/admin.route.js
import { Router } from "express";
import {
  checkAdmin,
  createAlbum,
  createSong,
  deleteAlbum,
  deleteSong,
} from "../controllers/admin.controller.js";
import { protectRoute, requireAdmin } from "../middleware/auth.middleware.js";

const router = Router();

// 🔹 Все маршруты защищены: пользователь должен быть авторизован и админ
router.use(protectRoute); // Проверка JWT (авторизация)
router.use(requireAdmin); // Проверка, что пользователь админ

// 🔹 Проверка админа
// GET /api/admin/check
router.get("/check", checkAdmin);

// 🔹 Песни
router.post("/songs", createSong); // Создать песню
router.delete("/songs/:id", deleteSong); // Удалить песню по ID

// 🔹 Альбомы
router.post("/albums", createAlbum); // Создать альбом
router.delete("/albums/:id", deleteAlbum); // Удалить альбом по ID

export default router;
