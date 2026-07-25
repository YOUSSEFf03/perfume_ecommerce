import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters.").max(160, "Name is too long."),
  description: z.string().min(2, "Description is required."),
  price: z.number({ message: "Enter a price." }).min(0, "Price must be zero or greater."),
  categoryId: z.string().min(1, "Select a category."),
  featured: z.boolean(),
  active: z.boolean(),
});
export type ProductFormValues = z.infer<typeof productSchema>;

export const productDefaultValues: ProductFormValues = {
  name: "",
  description: "",
  price: 0,
  categoryId: "",
  featured: false,
  active: true,
};
