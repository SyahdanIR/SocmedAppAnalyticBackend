import { Router } from "express";
import { authenticate } from "../middlewares/authMiddleware.js";
import { popularThread, countData } from "../controllers/AnalyticControler.js";
const route = Router();
route.get("/", authenticate, popularThread);
route.get("/count", authenticate, countData);
export default route;
//# sourceMappingURL=AnalyticRoutes.js.map