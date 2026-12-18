
import { badRequest } from '../utils/http-error.js';

export const validateBody = schema => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const errors = result.error.issues.flatMap(issue => {
      if (issue.code === 'unrecognized_keys') {
        return issue.keys.map(key => ({
          field: key,
          message: 'is not allowed',
        }));
      }

      return [{
        field: issue.path.join('.') || 'body',
        message: issue.message,
      }];
    });

    return next(
      badRequest('Request body failed validation', errors)
    );
  }

  req.body = result.data;
  next();
};
