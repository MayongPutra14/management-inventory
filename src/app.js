// APPLICATION CONFIGURATION
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { notFoundMiddleware } from "./middlewares/notFound.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app = express();

// register request middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// register the initial endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Server is running",
  });
});

// register fallback and error middleware
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
