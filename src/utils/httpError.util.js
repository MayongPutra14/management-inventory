// HELPER: CREATE ERROR WITH HTTP STATUS CODE
export const createHttpError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};
