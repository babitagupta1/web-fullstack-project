
import { z } from 'zod';

export const presignSchema = z.strictObject({
  contentType: z.string().min(1).max(50),
  size: z.number().int().min(1).max(50 * 1024 * 1024),
});

export const completeUploadSchema = z.strictObject({
  key: z.string().min(1).max(200),
});
