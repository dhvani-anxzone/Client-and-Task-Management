import express from 'express';
import cors from "cors";
import  { ROUTES } from "./constants/routes";
import routes from "../src/routes/index";
import { errorHandler } from "./middlewares/errorHandler";
import { activityLogger } from './middlewares/activitylogger.middleware';

const app = express();
app.use(cors());

app.use(express.json());
app.use((req, res, next) => {
  console.log("METHOD:", req.method);
  console.log("URL:", req.url);
  console.log("BODY:", req.body);        // now works correctly
  console.log("CONTENT-TYPE:", req.headers['content-type']);
  next();
});

app.use(activityLogger);
app.use(
  `${ROUTES.API.BASE}${ROUTES.API.VERSION}`,
  routes
);
app.use(errorHandler);

export default app;
