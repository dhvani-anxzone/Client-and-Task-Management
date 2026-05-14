import { Router } from "express";
import { ROUTES } from "../constants/routes";
import { AuthController } from "../controllers/authController";

const router = Router();
const authController = new AuthController();

// login
router.post(ROUTES.API.AUTH.LOGIN, authController.login);

// logout
router.post(ROUTES.API.AUTH.LOGOUT, authController.logout);


export default router;