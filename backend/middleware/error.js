export const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Route not found: ${req.method} ${req.originalUrl}`));
};

// One place that turns any thrown error into a clean JSON message.
export const errorHandler = (err, req, res, next) => {
  let status = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  let message = err.message || "Something went wrong.";

  if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(" ");
  } else if (err.name === "CastError") {
    status = 400;
    message = "That id is not valid.";
  } else if (err.code === 11000) {
    status = 409;
    message = `That ${Object.keys(err.keyValue || { value: 1 })[0]} is already in use.`;
  } else if (err.name === "MulterError") {
    status = 400;
  }
  if (status === 500 && process.env.NODE_ENV === "production") message = "Something went wrong on our side.";

  res.status(status).json({ message, ...(process.env.NODE_ENV !== "production" && { stack: err.stack }) });
};
