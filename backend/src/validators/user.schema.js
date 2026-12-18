
import { z } from 'zod';

const name = z.string()
  .trim()
  .min(1)
  .max(50)
  .regex(/^[\p{L}\p{M}' .-]+$/u);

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

const phone = z.string()
  .trim()
  .regex(/^\+?[0-9][0-9\s-]{6,19}$/);

const pastDate = z.iso.date()
  .refine(value => new Date(value) < new Date(), {
    message: 'Date must be in the past',
  });

const addressSchema = z.strictObject({
  street: z.string().trim().min(1).max(120),
  city: z.string().trim().min(1).max(80),
  postalCode: z.string().trim().max(20).optional(),
  country: z.string().trim().min(1).max(80),
});

export const createUserSchema = z.strictObject({
  firstName: name,
  lastName: name,
  email,
  password,
  phone: phone.optional(),
  dateOfBirth: pastDate.optional(),
  address: addressSchema.optional(),
});

export const updateUserSchema = createUserSchema
  .omit({ password: true })
  .partial()
  .refine(data => Object.keys(data).length > 0, {
    message: 'Provide at least one field to update',
  });
