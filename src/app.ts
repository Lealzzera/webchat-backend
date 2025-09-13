import express from "express";
import chatRouter from "./routes/chatRoutes";

const app = express();

app.use(express.json());

app.use("/chat", chatRouter);

export default app;
