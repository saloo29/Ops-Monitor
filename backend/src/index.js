import express from "express";
import cors from "cors";
import userRoutes from './routes/userRoutes.js'
import incidentRoutes from './routes/incidentRoutes.js'
import teamsRoutes from './routes/teamRoutes.js'
import dashboardRoutes from './routes/dashboardRoutes.js'

const app = express();

app.use(cors());
app.use(express.json());

app.use((res, req, next) => {
  console.log("Incoming request is " +  req.method + req.url);
  next();
});

app.use('/api', userRoutes);
app.use('/api/incidents', incidentRoutes);
app.use('/api/teams', teamsRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.listen(3000, () => {
  console.log("server running on 3000")
})