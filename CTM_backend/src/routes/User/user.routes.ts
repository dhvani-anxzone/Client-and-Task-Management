import { Router } from "express";
import userController from "../../modules/User/controller/user.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { ROUTES } from "../../constants/routes";

const router = Router();
console.log("✅ User routes loaded");
/**
 * POST /api/v1/users
 * Create user
 */
router.post(
  "/",
  authMiddleware,
//   authorize(PERMISSIONS.USERS.CREATE),
  userController.create
);

/**
 * GET /api/v1/users
 * Get all users
 */
router.get(
 "/",
  authMiddleware,
//   authorize(PERMISSIONS.USERS.READ),
  userController.getAll
);

/**
 * GET /api/v1/users/:id
 * Get single user
 */
router.get(
  ROUTES.API.USERS.DETAIL,
  authMiddleware,
//   authorize(PERMISSIONS.USERS.READ),
  userController.getOne
);

/**
 * PUT /api/v1/users/:id
 * Update user
 */
router.put(
  ROUTES.API.USERS.DETAIL,
  authMiddleware,
//   authorize(PERMISSIONS.USERS.UPDATE),
  userController.update
);

/**
 * DELETE /api/v1/users/:id
 * Delete user
 */
router.delete(
  ROUTES.API.USERS.DETAIL,
  authMiddleware,
//   authorize(PERMISSIONS.USERS.DELETE),
  userController.delete
);

export default router;