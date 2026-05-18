import { Router } from "express";
import scopeController from "../../modules/Scope/controller/scope.controller";
import { PERMISSIONS } from "../../constants/permissions";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { authorize } from "../../middlewares/authorize.middleware";
import { ROUTES } from "../../constants/routes";

const router = Router();
// POST /api/v1/scopes/month  — must be before /:id to avoid "month" matching as a UUID
router.get(
  "/month",
  authMiddleware,
  authorize(PERMISSIONS.SCOPES.READ),
  scopeController.getByMonth
);
// POST /api/v1/scopes
router.post(
  "/",
  authMiddleware,
  authorize(PERMISSIONS.SCOPES.CREATE),
  scopeController.create
);

// POST /api/v1/scopes/:scopeId/items
router.post(
  "/:scopeId/items",
  authMiddleware,
  authorize(PERMISSIONS.SCOPES.UPDATE),
  scopeController.addItem
);
 // GET /api/v1/scopes/:id
router.get(
  ROUTES.API.SCOPES.DETAIL,
  authMiddleware,
  authorize(PERMISSIONS.SCOPES.READ),
  scopeController.getOne
);

export default router;