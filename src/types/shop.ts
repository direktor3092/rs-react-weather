import { z } from 'zod';

export const ProductSchema = z.object({
  id: z.number(),
  title: z.string(),
  price: z.number(),
  description: z.string(),
  category: z.string(),
  image: z.string(),
});

export const ProductsSchema = z.array(ProductSchema);

export type Product = z.infer<typeof ProductSchema>;

export const CartItemSchema = z.object({
  productId: z.number(),
  title: z.string(),
  price: z.number(),
  quantity: z.number().int().min(1),
  image: z.string().optional(),
});

export const PersistedCartSchema = z.object({
  items: z.array(CartItemSchema),
});

export type CartItem = z.infer<typeof CartItemSchema>;
