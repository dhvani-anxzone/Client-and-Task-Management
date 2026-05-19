import express from 'express';
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import  { ROUTES } from "./constants/routes";
import routes from "../src/routes/index";
import { errorHandler } from "./middlewares/errorHandler";
import { activityLogger } from './middlewares/activitylogger.middleware';

const app = express();
app.use(helmet());
app.use(cors());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 429,
    message: "Too many requests from this IP, please try again after 15 minutes"
  }
});
app.use(limiter);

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
