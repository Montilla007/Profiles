import type { ErrorRequestHandler } from "express";
import { HttpError } from "../errors/HttpError.js";

function getErrorStatus(error: unknown): number {
  if (error instanceof HttpError) {
    return error.statusCode;
  }

  if (
    error &&
    typeof error === "object" &&
    "status" in error &&
    typeof error.status === "number" &&
    error.status >= 400 &&
    error.status <= 599
  ) {
    return error.status;
  }

  return 500;
}

function getErrorType(error: unknown): string | undefined {
  if (error && typeof error === "object" && "type" in error && typeof error.type === "string") {
    return error.type;
  }

  return undefined;
}

function getErrorName(error: unknown): string {
  if (error instanceof Error) return error.name;
  return "UnknownError";
}

const errorHandler: ErrorRequestHandler = (error: unknown, req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  const statusCode = getErrorStatus(error);
  const requestId = res.locals.requestId;
  const errorType = getErrorType(error);
  const code = error instanceof HttpError
    ? error.code
    : errorType === "entity.parse.failed"
      ? "INVALID_JSON"
      : errorType === "entity.too.large"
        ? "PAYLOAD_TOO_LARGE"
        : statusCode >= 500
          ? "INTERNAL_SERVER_ERROR"
          : "REQUEST_ERROR";
  const message = error instanceof HttpError
    ? error.message
    : code === "INVALID_JSON"
      ? "Request body contains invalid JSON."
      : code === "PAYLOAD_TOO_LARGE"
        ? "Request body is too large."
        : statusCode >= 500
          ? "An unexpected error occurred."
          : "Request could not be processed.";

  console.error(JSON.stringify({
    event: "http_error",
    requestId,
    method: req.method,
    path: req.path,
    statusCode,
    code,
    errorName: getErrorName(error),
    causeName: error instanceof HttpError && error.cause instanceof Error
      ? error.cause.name
      : undefined,
  }));

  res.status(statusCode).json({
    status: "error",
    error: {
      code,
      message,
      requestId,
    },
  });
};

export default errorHandler;
