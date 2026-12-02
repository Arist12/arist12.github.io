import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defaultRailTheme, railThemes } from "./lib/rail";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    // Thumbnail in the Writing list.
    cover: z.string().optional(),
    // Figure shown under the article header, above the text. `narrow` is served to phones.
    hero: z
      .object({ src: z.string(), narrow: z.string().optional(), alt: z.string(), caption: z.string().optional() })
      .optional(),
    // The look of the rail beside the article; see src/lib/rail.ts.
    rail: z.enum(railThemes).default(defaultRailTheme),
  }),
});
export const collections = { posts };
