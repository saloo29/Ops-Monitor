import express from "express";
import cors from "cors";
import userRoutes from './routes/userRoutes.js'
import incidentRoutes from './routes/incidentRoutes.js'
import teamsRoutes from './routes/teamRoutes.js'
import dashboardRoutes from './routes/dashboardRoutes.js'
import authenticate from "./middleware/auth.js";

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_ORIGIN,
}));
app.use(express.json({ limit: "1mb" }));

app.use('/api/users', userRoutes);
app.use('/api/incidents', authenticate, incidentRoutes);
app.use('/api/teams', authenticate, teamsRoutes);
app.use('/api/dashboard', authenticate, dashboardRoutes);

export default app;