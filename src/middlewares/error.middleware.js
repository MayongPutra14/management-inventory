// ERROR HANDLING MIDDLEWARE
export function errorMiddleware(error, req, res, next) {
  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    status: "failed",
    message: statusCode === 500 ? "Internal Server Error" : error.message,
  });
}
