import { z } from "zod";

const colorSchema = z.string().regex(/^#[a-f\d]{6}$/i, 'Use a color in #RRGGBB format.');

const createCategorySchema = z.object({
    title: z.string().trim().nonempty().max(32),
    color: colorSchema.optional(),
});

const patchCategorySchema = z.object({
    title: z.string().trim().nonempty().max(32).optional(),
    color: colorSchema.optional(),
}).refine(data => Object.keys(data).length > 0, {
  message: "At least one field must be provided.",
});

export {
  createCategorySchema,
  patchCategorySchema
};
