import "dotenv/config";
import express from "express";
import errorHandler from "./middleware/errorHandler.js";
import notFoundHandler from "./middleware/notFoundHandler.js";
import requestLogger from "./middleware/requestLogger.js";
import profileRouter from "./routes/profileRoutes.js";

const app = express();

app.use(requestLogger);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Backend API is running!",
    status: "success"
  });
});

app.use("/api/v1", profileRouter);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;