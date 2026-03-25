/**
 * json-server middleware
 * 1. Wraps list responses in { data, total, page, pageSize }
 *    to match the OpenAPI spec / frontend expectation.
 * 2. Coerces POST-generated numeric IDs to strings.
 * 3. Injects createdAt / updatedAt timestamps automatically.
 */
module.exports = (req, res, next) => {
  // Inject timestamps and stringify ID on POST (create)
  if (req.method === 'POST' && req.body) {
    const now = new Date().toISOString();
    req.body.createdAt = now;
    req.body.updatedAt = now;
  }

  // Inject updatedAt on PATCH/PUT (update)
  if ((req.method === 'PATCH' || req.method === 'PUT') && req.body) {
    req.body.updatedAt = new Date().toISOString();
  }
  // Intercept the json-server render method
  const originalJson = res.json.bind(res);

  res.json = (body) => {
    // Coerce id to string on single-item responses (POST / GET by id / PATCH)
    if (body && !Array.isArray(body) && body.id !== undefined) {
      body.id = String(body.id);
    }

    // Only wrap array responses on GET requests (list endpoints)
    if (req.method === 'GET' && Array.isArray(body)) {
      // Coerce all ids to string
      body = body.map((item) => ({ ...item, id: String(item.id) }));
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      // json-server already slices by _page/_limit; body is the current page slice
      // We read X-Total-Count header set by json-server for the real total
      const total = parseInt(res.getHeader('X-Total-Count')) || body.length;

      return originalJson({
        data: body,
        total,
        page,
        pageSize: limit,
      });
    }

    return originalJson(body);
  };

  next();
};
