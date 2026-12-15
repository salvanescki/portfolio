import { z } from 'astro/zod';

const nonEmptyTrimmedString = z.string().trim().min(1);

const GITHUB_REPO_URL_REGEX = /^https:\/\/github\.com\/[^/\s]+\/[^/\s]+\/?$/;

function isValidHttpsUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export const httpsUrlSchema = z
  .string()
  .trim()
  .refine(isValidHttpsUrl, { message: 'Must be a valid https:// URL' });

export const localizedStringSchema = z
  .object({
    es: nonEmptyTrimmedString,
    en: nonEmptyTrimmedString,
  })
  .strict();

export const localizedStringListSchema = z
  .object({
    es: z.array(nonEmptyTrimmedString).min(1),
    en: z.array(nonEmptyTrimmedString).min(1),
  })
  .strict();

export const slugSchema = z
  .string()
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    'Slug must be lowercase kebab-case (a-z, 0-9, single hyphens)',
  );

export const repositoryVisibilitySchema = z.enum(['public', 'private']);

export type LocalizedString = z.infer<typeof localizedStringSchema>;
export type LocalizedStringList = z.infer<typeof localizedStringListSchema>;
export type RepositoryVisibility = z.infer<typeof repositoryVisibilitySchema>;

function createProjectBaseShape() {
  return {
    published: z.boolean().default(false),
    featured: z.boolean().default(false),
    order: z.number().int().min(1),
    name: localizedStringSchema,
    shortDescription: localizedStringSchema,
    description: localizedStringSchema,
    problem: localizedStringSchema,
    role: localizedStringSchema.optional(),
    technologies: z.array(nonEmptyTrimmedString).min(1),
    features: localizedStringListSchema,
    architecture: localizedStringSchema,
    technicalDecisions: localizedStringListSchema,
    repositoryVisibility: repositoryVisibilitySchema,
    githubUrl: z.string().trim().optional(),
    productionUrl: z.string().trim().optional(),
    demoNote: localizedStringSchema.optional(),
  };
}

function validateProjectInvariants(
  data: {
    repositoryVisibility: RepositoryVisibility;
    githubUrl?: string;
    productionUrl?: string;
    demoNote?: LocalizedString;
  },
  ctx: z.RefinementCtx,
): void {
  if (data.repositoryVisibility === 'public') {
    if (!data.githubUrl) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['githubUrl'],
        message: 'Public projects must provide a verified GitHub repository URL',
      });
    } else if (
      !isValidHttpsUrl(data.githubUrl) ||
      !GITHUB_REPO_URL_REGEX.test(data.githubUrl)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['githubUrl'],
        message:
          'githubUrl must be a valid https://github.com/<owner>/<repo> URL',
      });
    }
  }

  if (data.repositoryVisibility === 'private' && data.githubUrl !== undefined) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['githubUrl'],
      message: 'Private projects must omit githubUrl',
    });
  }

  if (
    data.productionUrl !== undefined &&
    !isValidHttpsUrl(data.productionUrl)
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['productionUrl'],
      message: 'productionUrl must be a valid https:// URL',
    });
  }

  if (data.demoNote !== undefined && !data.productionUrl) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['demoNote'],
      message: 'demoNote is only allowed when productionUrl is provided',
    });
  }
}

export function createProjectSchema(): z.ZodEffects<
  z.ZodObject<ReturnType<typeof createProjectBaseShape>, 'strict'>
>;
export function createProjectSchema<TImage extends z.ZodTypeAny>(
  imageSchema: TImage,
): z.ZodEffects<
  z.ZodObject<
    ReturnType<typeof createProjectBaseShape> & {
      coverImage: z.ZodOptional<
        z.ZodObject<
          {
            image: TImage;
            alt: typeof localizedStringSchema;
          },
          'strict'
        >
      >;
      screenshots: z.ZodOptional<
        z.ZodArray<
          z.ZodObject<
            {
              image: TImage;
              alt: typeof localizedStringSchema;
              caption: z.ZodOptional<typeof localizedStringSchema>;
            },
            'strict'
          >
        >
      >;
    },
    'strict'
  >
>;
export function createProjectSchema<TImage extends z.ZodTypeAny>(
  imageSchema?: TImage,
) {
  const baseShape = createProjectBaseShape();

  if (imageSchema) {
    const coverImageSchema = z
      .object({
        image: imageSchema,
        alt: localizedStringSchema,
      })
      .strict();

    const screenshotItemSchema = z
      .object({
        image: imageSchema,
        alt: localizedStringSchema,
        caption: localizedStringSchema.optional(),
      })
      .strict();

    return z
      .object({
        ...baseShape,
        coverImage: coverImageSchema.optional(),
        screenshots: z.array(screenshotItemSchema).optional(),
      })
      .strict()
      .superRefine(validateProjectInvariants);
  }

  return z.object(baseShape).strict().superRefine(validateProjectInvariants);
}

export const projectBaseSchema = createProjectSchema();

export type ProjectData = z.infer<typeof projectBaseSchema>;

export const developerProfileSchema = z
  .object({
    name: nonEmptyTrimmedString,
    roleTitle: localizedStringSchema,
    heroCopy: localizedStringSchema,
    about: z
      .object({
        intro: localizedStringSchema,
        education: localizedStringSchema,
        interests: localizedStringListSchema,
        languages: localizedStringListSchema.optional(),
      })
      .strict(),
    contact: z
      .object({
        emails: z.array(z.string().trim().email()).min(1),
        githubUrl: httpsUrlSchema,
        linkedinUrl: httpsUrlSchema,
        location: localizedStringSchema.optional(),
      })
      .strict(),
  })
  .strict();

export type DeveloperProfile = z.infer<typeof developerProfileSchema>;
