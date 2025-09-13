import { Router } from "express";
import { sendMessage } from "../controllers/chatController";

const chatRouter = Router();

chatRouter.post("/send", sendMessage);

export default chatRouter;
