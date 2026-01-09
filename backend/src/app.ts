import express from "express";
import { router } from "./route";
import { errorHandler } from "./share/middlewars/errorHandler";
import { setupSwagger } from "./config/swagger";
import { env } from "./config/env";
import cors from "cors";

const { url_frontend } = env();
const app = express();

app.use(
  cors({
    origin: url_frontend,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(router);
app.use(errorHandler);

setupSwagger(app);

export { app };
