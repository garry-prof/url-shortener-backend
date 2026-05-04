export function notFound(req, res) {
  res.status(404).json({
    error: "Not Found",
    message: `Route ${req.method} ${req.originalUrl} does not exist`
  });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  if (err?.name === "ZodError") {
    return res.status(400).json({
      error: "Validation Error",
      details: err.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message
      }))
    });
  }

  const status = err.status || 500;

  if (status >= 500) {
    console.error(err);
  }

  res.status(status).json({
    error: status >= 500 ? "Internal Server Error" : err.message,
    message: status >= 500 ? "Something went wrong" : err.message
  });
}
