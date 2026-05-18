
import { ROUTES } from '../constants/routes';
import { Router } from 'express';
const router = Router();
import authRoutes from './auth.routes';
import clientRoutes from './Client/client.route';
import scopeRoutes from './Scope/scope.routes';
import scopeItemRoutes from './ScopeItem/scopeitem.routes';
import taskroutes from "./Task/task.routes";
import userRoutes from "./User/user.routes";
import activitylogroutes from "./ActivityLog/activitylog.routes";
import tasktimeroutes from "./TaskTimelog/tasktime.routes";

//auth routes
router.use(
  ROUTES.API.AUTH.BASE,
  authRoutes
);
//user routes
router.use(
  ROUTES.API.USERS.BASE,
  userRoutes
)

//client routes
router.use(
  ROUTES.API.CLIENTS.BASE,
  clientRoutes
);

//scope route
router.use(
  ROUTES.API.SCOPES.BASE,
  scopeRoutes
);
//scope item routes
router.use(
  ROUTES.API.SCOPE_ITEMS.BASE,
  scopeItemRoutes
);

//task routes
router.use(
  ROUTES.API.TASKS.BASE,
  taskroutes
);
router.use(
  ROUTES.API.TASKLOG.BASE,
  tasktimeroutes
)

router.use(
  ROUTES.API.ACTIVITYLOGS.BASE,
  activitylogroutes
)

export default router;