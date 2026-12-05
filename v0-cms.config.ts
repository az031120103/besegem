import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    blog: defineCollection({
      label: 'Blog',
      schema: z.object({
        title: z.string().min(1),
        description: fields.textarea(),
        date: fields.date(),
        status: z.enum(['draft', 'published']).default('draft'),
        tags: fields.tags(),
        label: z.string(),
        image: fields.image(),
        imageAlt: z.string(),
      }),
    }),
  },
})
