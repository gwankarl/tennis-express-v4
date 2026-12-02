import { Router } from "express";
import { sendSuccess } from "../../shared/http/responses.js";

export const systemRouter = Router();

systemRouter.get("/health", (_request, response) => {
  sendSuccess(response, { status: "ok" });
});
