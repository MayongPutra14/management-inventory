import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware.js";
import {
  registerController,
  loginController,
  refreshTokenController,
  logoutController,
  getMeController,
} from "./auth.controller.js";

const router = Router();

// public auth enpoints
router.post("/register", registerController);
router.post("/login", loginController);
router.post("/refresh", refreshTokenController);
router.post("/logout", logoutController);

// protected auth endpoint
router.get("/me", authenticate, getMeController);

export default router;
