import { z } from 'zod';

export const updateProfileSchema = z.object({
  body: z.object({
    fullName: z.string().min(2, 'Full name must be at least 2 characters'),
    brandName: z.string().min(1, 'Brand name is required').default('NSR'),
    headline: z.string().min(3, 'Headline is required'),
    shortBio: z.string().min(10, 'Short bio is required'),
    fullBio: z.string().min(20, 'Full bio is required'),
    location: z.string().min(2, 'Location is required'),
    email: z.string().email('Valid email is required'),
    phone: z.string().optional().nullable(),
    avatarUrl: z.string().url().optional().nullable().or(z.literal('')),
    resumeUrl: z.string().url().optional().nullable().or(z.literal('')),
    githubUrl: z.string().url().optional().nullable().or(z.literal('')),
    linkedinUrl: z.string().url().optional().nullable().or(z.literal('')),
    twitterUrl: z.string().url().optional().nullable().or(z.literal('')),
    openForWork: z.boolean().default(true),
  }),
});
