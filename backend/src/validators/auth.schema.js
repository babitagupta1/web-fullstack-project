
import { z } from 'zod';
import { ROLES } from '../services/users.service.js';

const email = z.string()
  .trim()
  .toLowerCase()
  .max(254)
  .pipe(z.email());

const password = z.string()
  .min(8)
  .max(72)
  .regex(/[A-Za-z]/, 'Must contain at least one letter')
  .regex(/[0-9]/, 'Must contain at least one number');

export const loginSchema = z.strictObject({
  email,
  password: z.string().min(1).max(72),
});

export const changePasswordSchema = z.strictObject({
  currentPassword: z.string().min(1).max(72),
  newPassword: password,
});

export const changeRoleSchema = z.strictObject({
  role: z.enum(ROLES),
});
