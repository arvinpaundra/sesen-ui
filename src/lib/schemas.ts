import { z } from 'zod';

export const donationSchema = z.object({
  id: z.number(),
  name: z.string().min(1, { message: 'Name is required' }),
  amount: z.number().positive({ message: 'Amount must be positive' }),
  message: z.string().optional(),
  date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Invalid date string",
  }),
});

export type Donation = z.infer<typeof donationSchema>;

export const loginSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

export type LoginData = z.infer<typeof loginSchema>;
