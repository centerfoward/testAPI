export class AppError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

export class NotFoundError extends AppError {
  constructor(message = "리소스를 찾을 수 없습니다.") {
    super(message, 404);
  }
}

export function errorMiddleware(err, req, res, next) {
  const status = err.status || 500;
  const body = { ok: false, error: err.message || "Internal Server Error" };
  if (process.env.NODE_ENV !== "production") body.stack = err.stack;
  res.status(status).json(body);
}
