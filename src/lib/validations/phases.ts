import { z } from 'zod';

/**
 * Validation schemas for Phase and Lot forms
 * Using Zod for type-safe runtime validation
 */

// ========== PHASE VALIDATION ==========

export const phaseFormSchema = z.object({
  name: z
    .string()
    .min(1, 'Phase name is required')
    .min(3, 'Phase name must be at least 3 characters')
    .max(100, 'Phase name must not exceed 100 characters'),
  description: z
    .string()
    .max(500, 'Description must not exceed 500 characters')
    .optional(),
  sitePlanImage: z
    .instanceof(File)
    .refine((file) => file.size <= 5 * 1024 * 1024, 'Image must be less than 5MB')
    .refine(
      (file) =>
        ['image/jpeg', 'image/jpg', 'image/png', 'image/svg+xml', 'image/webp'].includes(
          file.type
        ),
      'Only .jpg, .png, .svg, or .webp files are allowed'
    )
    .optional()
    .nullable(),
  status: z.enum(['planning', 'active', 'completed', 'on_hold']).optional(),
  startDate: z.string().optional(),
  targetCompletionDate: z.string().optional(),
});

export const updatePhaseSchema = z.object({
  name: z
    .string()
    .min(3, 'Phase name must be at least 3 characters')
    .max(100, 'Phase name must not exceed 100 characters')
    .optional(),
  description: z
    .string()
    .max(500, 'Description must not exceed 500 characters')
    .optional(),
  sitePlanImage: z
    .instanceof(File)
    .refine((file) => file.size <= 5 * 1024 * 1024, 'Image must be less than 5MB')
    .refine(
      (file) =>
        ['image/jpeg', 'image/jpg', 'image/png', 'image/svg+xml', 'image/webp'].includes(
          file.type
        ),
      'Only .jpg, .png, .svg, or .webp files are allowed'
    )
    .optional()
    .nullable(),
  status: z.enum(['planning', 'active', 'completed', 'on_hold']).optional(),
  startDate: z.string().optional(),
  targetCompletionDate: z.string().optional(),
  actualCompletionDate: z.string().optional(),
});

// ========== LOT VALIDATION ==========

const priceRegex = /^\$?[\d,]+(\.\d{2})?$/;

export const lotFormSchema = z.object({
  number: z
    .number({
      required_error: 'Lot number is required',
      invalid_type_error: 'Lot number must be a number',
    })
    .int('Lot number must be a whole number')
    .positive('Lot number must be positive'),
  builder: z
    .string()
    .min(1, 'Builder is required')
    .max(100, 'Builder name must not exceed 100 characters'),
  model: z.string().max(100, 'Model name must not exceed 100 characters').optional(),
  status: z.enum(['available', 'reserved', 'sold', 'unavailable', 'on_hold'], {
    required_error: 'Status is required',
  }),
  price: z
    .string()
    .min(1, 'Price is required')
    .regex(priceRegex, 'Price must be in valid format (e.g., $120,000 or 120000)'),
  sqft: z
    .number()
    .int('Square feet must be a whole number')
    .positive('Square feet must be positive')
    .max(50000, 'Square feet seems unrealistic')
    .optional()
    .nullable(),
  bedrooms: z
    .number()
    .int('Bedrooms must be a whole number')
    .min(0, 'Bedrooms cannot be negative')
    .max(20, 'Bedrooms must be 20 or less')
    .optional()
    .nullable(),
  bathrooms: z
    .number()
    .min(0, 'Bathrooms cannot be negative')
    .max(20, 'Bathrooms must be 20 or less')
    .optional()
    .nullable(),
  stories: z
    .number()
    .int('Stories must be a whole number')
    .min(1, 'Stories must be at least 1')
    .max(10, 'Stories must be 10 or less')
    .optional()
    .nullable(),
  garageSpaces: z
    .number()
    .int('Garage spaces must be a whole number')
    .min(0, 'Garage spaces cannot be negative')
    .max(10, 'Garage spaces must be 10 or less')
    .optional()
    .nullable(),
  moveInDate: z
    .string()
    .refine((date) => {
      if (!date) return true;
      const parsed = new Date(date);
      return !isNaN(parsed.getTime());
    }, 'Invalid date format')
    .optional(),
  notes: z.string().max(1000, 'Notes must not exceed 1000 characters').optional(),
});

export const updateLotSchema = z.object({
  builder: z.string().max(100, 'Builder name must not exceed 100 characters').optional(),
  model: z.string().max(100, 'Model name must not exceed 100 characters').optional(),
  status: z.enum(['available', 'reserved', 'sold', 'unavailable', 'on_hold']).optional(),
  price: z.string().regex(priceRegex, 'Price must be in valid format').optional(),
  sqft: z
    .number()
    .int('Square feet must be a whole number')
    .positive('Square feet must be positive')
    .max(50000, 'Square feet seems unrealistic')
    .optional()
    .nullable(),
  bedrooms: z
    .number()
    .int('Bedrooms must be a whole number')
    .min(0, 'Bedrooms cannot be negative')
    .max(20, 'Bedrooms must be 20 or less')
    .optional()
    .nullable(),
  bathrooms: z
    .number()
    .min(0, 'Bathrooms cannot be negative')
    .max(20, 'Bathrooms must be 20 or less')
    .optional()
    .nullable(),
  stories: z
    .number()
    .int('Stories must be a whole number')
    .min(1, 'Stories must be at least 1')
    .max(10, 'Stories must be 10 or less')
    .optional()
    .nullable(),
  garageSpaces: z
    .number()
    .int('Garage spaces must be a whole number')
    .min(0, 'Garage spaces cannot be negative')
    .max(10, 'Garage spaces must be 10 or less')
    .optional()
    .nullable(),
  moveInDate: z
    .string()
    .refine((date) => {
      if (!date) return true;
      const parsed = new Date(date);
      return !isNaN(parsed.getTime());
    }, 'Invalid date format')
    .optional(),
  notes: z.string().max(1000, 'Notes must not exceed 1000 characters').optional(),
});

export const lotStatusSchema = z.object({
  status: z.enum(['available', 'reserved', 'sold', 'unavailable', 'on_hold'], {
    required_error: 'Status is required',
  }),
});

// ========== TYPE EXPORTS ==========

export type PhaseFormData = z.infer<typeof phaseFormSchema>;
export type UpdatePhaseData = z.infer<typeof updatePhaseSchema>;
export type LotFormData = z.infer<typeof lotFormSchema>;
export type UpdateLotData = z.infer<typeof updateLotSchema>;
export type LotStatusData = z.infer<typeof lotStatusSchema>;

// ========== VALIDATION HELPER FUNCTIONS ==========

/**
 * Validate phase form data
 */
export function validatePhaseForm(data: unknown) {
  return phaseFormSchema.safeParse(data);
}

/**
 * Validate lot form data
 */
export function validateLotForm(data: unknown) {
  return lotFormSchema.safeParse(data);
}

/**
 * Validate lot status update
 */
export function validateLotStatus(data: unknown) {
  return lotStatusSchema.safeParse(data);
}

/**
 * Format Zod errors for display
 */
export function formatZodErrors(errors: z.ZodError | undefined) {
  if (!errors || !errors.errors) {
    return [];
  }
  return errors.errors.map((error) => ({
    field: error.path.join('.'),
    message: error.message,
  }));
}

/**
 * Normalize price string to remove $ and commas for API submission
 */
export function normalizePrice(price: string): number {
  return parseFloat(price.replace(/[$,]/g, ''));
}

/**
 * Format price number to display string
 */
export function formatPrice(price: number): string {
  return `$${price.toLocaleString()}`;
}
