// NOT FOUND MIDDLEWARE
export function notFoundMiddleware(req, res, next) {
  // create an error for an unknown endpoint
  const error = new error("Endpoint Not Found");
  error.statusCode = 404;

  next(error);
}
