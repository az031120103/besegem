import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    brand: defineCollection({
      label: 'Brand pages',
      schema: z.object({
        title: z.string().min(1),
        description: fields.textarea(),
      }),
    }),
  },
})
