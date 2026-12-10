import express from "express";
import cors from "cors";
import userRoutes from './routes/userRoutes.js'
import incidentRoutes from './routes/incidentRoutes.js'
import teamsRoutes from './routes/teamRoutes.js'
import dashboardRoutes from './routes/dashboardRoutes.js'
import authenticate from "./middleware/auth.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use((res, req, next) => {
  console.log("Incoming request is " +  req.method + req.url);
  next();
});

app.use('/api/users', userRoutes);
app.use('/api/incidents', authenticate, incidentRoutes);
app.use('/api/teams', authenticate, teamsRoutes);
app.use('/api/dashboard', authenticate, dashboardRoutes);

app.listen(3000, () => {
  console.log("server running on 3000")
})