import { z } from 'zod';

// Skill validation
export const createSkillSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Skill name is required'),
    category: z.enum(['Frontend', 'Backend', 'Databases', 'DevOps & Cloud', 'Tools', 'Soft Skills']),
    proficiency: z.number().min(1).max(100).default(80),
    icon: z.string().optional().nullable(),
    isFeatured: z.boolean().default(false),
    displayOrder: z.number().int().default(0),
  }),
});

export const updateSkillSchema = z.object({
  body: createSkillSchema.shape.body.partial(),
});

// Experience validation
export const createExperienceSchema = z.object({
  body: z.object({
    organization: z.string().min(1, 'Organization is required'),
    position: z.string().min(1, 'Position is required'),
    location: z.string().optional().nullable(),
    employmentType: z.string().default('Full-time'),
    description: z.string().min(5, 'Description is required'),
    responsibilities: z.string().optional().nullable(),
    logoUrl: z.string().url().optional().nullable().or(z.literal('')),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().optional().nullable(),
    isCurrent: z.boolean().default(false),
    displayOrder: z.number().int().default(0),
  }),
});

export const updateExperienceSchema = z.object({
  body: createExperienceSchema.shape.body.partial(),
});

// Education validation
export const createEducationSchema = z.object({
  body: z.object({
    institution: z.string().min(1, 'Institution is required'),
    degree: z.string().min(1, 'Degree is required'),
    fieldOfStudy: z.string().min(1, 'Field of study is required'),
    grade: z.string().optional().nullable(),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().optional().nullable(),
    expectedGraduation: z.string().optional().nullable(),
    description: z.string().optional().nullable(),
    location: z.string().optional().nullable(),
    displayOrder: z.number().int().default(0),
  }),
});

export const updateEducationSchema = z.object({
  body: createEducationSchema.shape.body.partial(),
});

// Certification validation
export const createCertificationSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Certificate name is required'),
    issuingOrg: z.string().min(1, 'Issuing organization is required'),
    issueDate: z.string().min(1, 'Issue date is required'),
    expiryDate: z.string().optional().nullable(),
    credentialId: z.string().optional().nullable(),
    credentialUrl: z.string().url().optional().nullable().or(z.literal('')),
    certificateUrl: z.string().url().optional().nullable().or(z.literal('')),
    displayOrder: z.number().int().default(0),
  }),
});

export const updateCertificationSchema = z.object({
  body: createCertificationSchema.shape.body.partial(),
});

// Achievement validation
export const createAchievementSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Achievement title is required'),
    category: z.string().min(1, 'Category is required'),
    dateAchieved: z.string().min(1, 'Date achieved is required'),
    description: z.string().min(5, 'Description is required'),
    evidenceUrl: z.string().url().optional().nullable().or(z.literal('')),
    displayOrder: z.number().int().default(0),
  }),
});

export const updateAchievementSchema = z.object({
  body: createAchievementSchema.shape.body.partial(),
});

// Contact Message validation
export const createMessageSchema = z.object({
  body: z.object({
    senderName: z.string().min(2, 'Name must be at least 2 characters'),
    senderEmail: z.string().email('Valid email address is required'),
    subject: z.string().min(2, 'Subject must be at least 2 characters'),
    message: z.string().min(10, 'Message must be at least 10 characters'),
  }),
});
