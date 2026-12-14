export function notFound(req, res, next) {
  if (req.path.startsWith("/api")) {
    res.status(404).json({ error: "Not found." });
    return;
  }
  next();
}

export function errorHandler(error, _req, res, _next) {
  if (error?.code === 11000) {
    res.status(400).json({ error: "That name or address is already in use." });
    return;
  }
  const status = error.status || 400;
  const message = status >= 500 ? "Something went wrong." : (error.message || "Something went wrong.");
  if (status >= 500) console.error(error);
  res.status(status).json({ error: message });
}
