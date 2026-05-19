import { Router } from "express";
import taskController from "../../modules/Tasks/controller/task.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { authorize } from "../../middlewares/authorize.middleware";
import { ROUTES } from "../../constants/routes";
import { PERMISSIONS } from "../../constants/permissions";

const router = Router();

/**
 * GET /tasks
 */
router.get(
  "/",
  authMiddleware,
  authorize(PERMISSIONS.TASKS.READ_ALL), //admin manager
  taskController.getAll
);

/**
 * GET /tasks/followups/active
 */
router.get(
  ROUTES.API.TASKS.FOLLOWUPS,
  authMiddleware,
  taskController.getActiveFollowUps
);

/**
 * GET /tasks/:id
 */
router.get(
  ROUTES.API.TASKS.DETAIL,
  authMiddleware,
  authorize(PERMISSIONS.TASKS.READ_ALL),
  taskController.getOne
);

/**
 * PUT /tasks/:id/assign
 */
router.put(
  ROUTES.API.TASKS.ASSIGN,
  authMiddleware,
  authorize(PERMISSIONS.TASKS.ASSIGN),
  taskController.assign
);

/**
 * POST /tasks/bulkassign
 */
router.post(
  ROUTES.API.TASKS.BULK_ASSIGN,
  authMiddleware,
  authorize(PERMISSIONS.TASKS.ASSIGN),
  taskController.bulkAssign
);

/**
 * PUT /tasks/:id/status
 */
router.put(
  ROUTES.API.TASKS.UPDATE_STATUS,
  authMiddleware,
   authorize(PERMISSIONS.TASKS.UPDATE),
  taskController.updateStatus
);

/**
 * POST /tasks/generatetasks/:id
 */
router.post(
  ROUTES.API.TASKS.GENERATE_TASKS,
  authMiddleware,
  authorize(PERMISSIONS.TASKS.CREATE),
  taskController.generateTasks
);
router.put(
  ROUTES.API.TASKS.DETAIL + "/estimate",
   authMiddleware,
  taskController.setEstimate)
  
console.log("Task routes loaded");


export default router;