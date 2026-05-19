import { Router } from "express";
import TaskLogController  from "../../modules/TaskTimelog/controller/tasklog.controller";
import { ROUTES } from "../../constants/routes";

const router = Router();

// GET task timelogs
router.get(
  "/task/:taskId",
  TaskLogController.getTaskLogs
);

// CREATE timelog
router.post(
  "/task/:taskId",
  TaskLogController.createTimelog
);

// UPDATE timelog
router.put(
  "/:id",
  TaskLogController.updateTimelog
);

export default router;