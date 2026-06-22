
console.log("APP FILE RUNNING");
import express from "express";
//import dotenv from "dotenv";
import cors from "cors";
import { errorMiddleware } from "./middlewares/error.js";
import reservationRouter from "./routes/reservationRoute.js";
import aiRoute from "./routes/aiRoute.js";
import { dbConnection } from "./database/dbConnection.js";

const app = express();
//dotenv.config({ path: "./config.env" });
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST", "DELETE"],
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/reservation", reservationRouter);
app.use("/api/v1/ai", aiRoute);
app.get("/", (req, res, next)=>{return res.status(200).json({
  success: true,
  message: "HELLO WORLD AGAIN"
})})
console.log("DB FUNCTION =", dbConnection);
dbConnection();

app.use(errorMiddleware);
export default app;
