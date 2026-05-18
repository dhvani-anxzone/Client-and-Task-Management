import { Router } from "express";

import scopeItemController from "../../modules/ScopeItems/controller/scopeitem.controller";
import { PERMISSIONS } from "../../constants/permissions";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { authorize } from "../../middlewares/authorize.middleware";

const router = Router();

/**
 * PUT /api/v1/scope-items/:itemId
 */
router.put(
  "/:scopeId/:itemId",
  authMiddleware,
  authorize(PERMISSIONS.SCOPES.UPDATE),
  scopeItemController.update
);

export default router;