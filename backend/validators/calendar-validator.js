import { z } from "zod";

const calendarCreateSchema = z.object({
    title: z.string().max(32).nonempty(),
    description: z.string().optional(),
    color: z.string().optional(),
});

const calendarUpdateSchema = z.object({
    title: z.string().max(32).nonempty().optional(),
    description: z.string().optional(),
    color: z.string().optional(),
}).refine(data => Object.keys(data).length > 0, {
    message: "At least one field must be provided.",
});

export {
    calendarCreateSchema,
    calendarUpdateSchema
};
