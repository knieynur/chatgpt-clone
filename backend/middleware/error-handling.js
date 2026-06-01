

export const errorHandler = (err, req, res, next) => {
  // 1. Log the full stack trace on the server console for the developer to debug
  console.error("❌ [Server Error Exception]:", err.message);
  if (err.stack) {
    console.error(err.stack);
  }

  // 2. Determine the type of error and set appropriate HTTP status codes
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";
  let errorType = "Server Error";

  // Handle specific MySQL Database Errors
  if (err.code && err.code.startsWith('ER_')) {
    statusCode = 503; // Service Unavailable
    errorType = "Database Error";
    message = "Database operational failure. Could not persist or fetch chat logs.";
  }

  // Handle Request Body Validation Errors
  if (err.name === "ValidationError" || statusCode === 400) {
    statusCode = 400; // Bad Request
    errorType = "Validation Error";
  }

  // 3. Send a unified JSON contract back to the Frontend / Postman
  res.status(statusCode).json({
    success: false,
    error: {
      type: errorType,
      message: message,
      status: statusCode
    }
  });
};