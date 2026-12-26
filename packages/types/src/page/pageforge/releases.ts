import { z } from "zod";

import { pageForgeIdSchema, pageForgeSettingsSchema, pageForgeSlugSchema } from "./schema";

const audience = z.enum(["private", "public"]);
export const pageForgeReviewSchema = z.object({
  active: pageForgeIdSchema.nullable(),
  collections: z
    .array(z.object({ published: z.number(), slug: z.string(), title: z.string() }))
    .default([]),
  earlierHandles: z.array(pageForgeSlugSchema).optional(),
  handle: z.string().nullable(),
  history: z.array(z.object({ createdAt: z.string(), id: pageForgeIdSchema, number: z.number() })),
  liveCollections: z
    .array(
      z.object({
        entries: z.array(z.object({ changed: z.boolean(), slug: pageForgeSlugSchema })),
        slug: pageForgeSlugSchema,
      }),
    )
    .optional(),
  livePages: z
    .array(
      z.object({
        changed: z.boolean(),
        id: pageForgeIdSchema,
        path: z.string(),
        title: z.string(),
      }),
    )
    .default([])
    .optional(),
  liveTranslations: z
    .array(
      z.object({
        locale: z.enum(["en", "tr"]),
        pageId: pageForgeIdSchema,
        sourcePageId: pageForgeIdSchema,
      }),
    )
    .default([])
    .optional(),
  pages: z.array(
    z.object({
      audience: audience.optional(),
      builderRevision: z.number().nullable().optional(),
      id: pageForgeIdSchema,
      included: z.boolean().optional(),
      liveAudience: audience.optional(),
      revision: z.number(),
      slug: z.string(),
      stale: z.boolean().optional(),
      title: z.string(),
      unavailableLinks: z.boolean().optional(),
      visible: z.boolean(),
    }),
  ),
  // Absent until the database has the sample content migration.
  sampleFooter: z.boolean().optional(),
  samples: z.array(z.string()),
  settings: pageForgeSettingsSchema,
  token: z.string().regex(/^[a-f0-9]{32}$/),
  unapprovedImages: z.number().int().nonnegative(),
});
export type PageForgeReview = z.output<typeof pageForgeReviewSchema>;

export const pageForgeAssetsSchema = z.array(
  z.object({
    bytes: z.number(),
    id: pageForgeIdSchema,
    label: z.string(),
    motion: z.boolean().optional(),
    status: z.enum(["pending", "approved", "revoked"]),
  }),
);
export type PageForgeAsset = z.output<typeof pageForgeAssetsSchema>[number];
