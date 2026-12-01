import type { RequestHandler } from "express";
import { HttpError } from "../errors/HttpError.js";

const notFoundHandler: RequestHandler = (_req, _res, next) => {
  next(new HttpError(404, "NOT_FOUND", "Route not found."));
};

export default notFoundHandler;
