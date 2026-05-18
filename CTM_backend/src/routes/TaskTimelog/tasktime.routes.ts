import { Router } from "express";
import TaskLogController  from "../../modules/TaskTimelog/controller/tasklog.controller";
import { ROUTES } from "../../constants/routes";

const router = Router();

// GET task timelogs
router.get(
  ROUTES.API.TASKLOG.BASE + "/task/:taskId",
  TaskLogController.getTaskLogs
);

// CREATE timelog
router.post(
  ROUTES.API.TASKLOG.BASE + "/task/:taskId",
  TaskLogController.createTimelog
);

// UPDATE timelog
router.put(
  ROUTES.API.TASKLOG.BASE + "/:id",
  TaskLogController.updateTimelog
);

export default router;