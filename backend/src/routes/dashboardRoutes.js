// dashboardRoutes.js
import { Router } from "express";
import { getDashboardStats, getDashboardTrends } from "../controllers/dashboardController.js";

const router = Router();

router.get('/stats', getDashboardStats);
router.get('/trends', getDashboardTrends);

export default router;