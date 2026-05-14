import { Router } from "express";
import activityController from "../../modules/ActivityLog/controller/activitylog.controller";
import { authMiddleware} from "../../middlewares/auth.middleware";
import { ROUTES } from "../../constants/routes";

const router = Router();
console.log("logsroutes loaded")

// GET /activity-logs — paginated feed with filters
router.get(
  "/",
  authMiddleware,
  activityController.getLogs
);

// GET /activity-logs/task/:taskId — timeline of one task
router.get(
  "/task/:taskId",
  authMiddleware,
  activityController.getTaskLogs
);

export default router;