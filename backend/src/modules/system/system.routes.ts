import { Router } from "express";

export const systemRouter = Router();

systemRouter.get("/health", (_request, response) => {
  response.status(200).json({ status: "ok" });
});
