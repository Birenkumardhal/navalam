/** Parses ?page and ?limit. page >= 1, limit is clamped to 1..max. */
export function pageParams(req, { limit = 10, max = 100 } = {}) {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const size = Math.min(max, Math.max(1, parseInt(req.query.limit, 10) || limit));
  return { page, limit: size, skip: (page - 1) * size };
}

/** Case-insensitive "contains" regex for user-typed search text. */
export function searchRegex(text) {
  return new RegExp(String(text).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
}

/** Runs a paginated find() and returns the page of docs plus pagination metadata. */
export async function paginate(model, filter, req, { sort = { createdAt: -1 }, populate, limit, max } = {}) {
  const { page, limit: size, skip } = pageParams(req, { limit, max });
  let query = model.find(filter).sort(sort).skip(skip).limit(size);
  if (populate) query = query.populate(populate);
  const [docs, total] = await Promise.all([query, model.countDocuments(filter)]);
  const totalPages = Math.max(1, Math.ceil(total / size));
  return { docs, pagination: { page, limit: size, total, totalPages, hasNext: page < totalPages, hasPrev: page > 1 } };
}
