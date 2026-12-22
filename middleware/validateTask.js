const STATUSES = ['Pending', 'In Progress', 'Completed'];
const PRIORITIES = ['Low', 'Medium', 'High'];
const CATEGORIES = ['Personal', 'Work', 'Study', 'Other'];
const ALLOWED_FIELDS = ['title', 'description', 'status', 'priority', 'category', 'dueDate'];

const fail = (res, next, message) => {
  res.status(400);
  return next(new Error(message));
};

// isUpdate = true  -> PATCH: every field optional, but body must not be empty
// isUpdate = false -> POST : title is required
const buildValidator = (isUpdate) => (req, res, next) => {
  const body = req.body;

  if (!body || typeof body !== 'object' || Array.isArray(body) || Object.keys(body).length === 0) {
    return fail(res, next, 'Request body is required');
  }

  const unknown = Object.keys(body).filter((key) => !ALLOWED_FIELDS.includes(key));
  if (unknown.length) {
    return fail(res, next, `Unknown field(s): ${unknown.join(', ')}`);
  }

  if (!isUpdate || body.title !== undefined) {
    if (typeof body.title !== 'string' || body.title.trim() === '') {
      return fail(res, next, 'Title is required and must be a non-empty string');
    }
    if (body.title.trim().length > 150) {
      return fail(res, next, 'Title cannot exceed 150 characters');
    }
  }

  if (body.description !== undefined && typeof body.description !== 'string') {
    return fail(res, next, 'Description must be a string');
  }
  if (body.status !== undefined && !STATUSES.includes(body.status)) {
    return fail(res, next, `Status must be one of: ${STATUSES.join(', ')}`);
  }
  if (body.priority !== undefined && !PRIORITIES.includes(body.priority)) {
    return fail(res, next, `Priority must be one of: ${PRIORITIES.join(', ')}`);
  }
  if (body.category !== undefined && !CATEGORIES.includes(body.category)) {
    return fail(res, next, `Category must be one of: ${CATEGORIES.join(', ')}`);
  }
  if (body.dueDate !== undefined && body.dueDate !== null && body.dueDate !== '') {
    if (Number.isNaN(new Date(body.dueDate).getTime())) {
      return fail(res, next, 'dueDate must be a valid date (e.g. 2026-12-10)');
    }
  }

  next();
};

module.exports = {
  validateCreateTask: buildValidator(false),
  validateUpdateTask: buildValidator(true),
};
