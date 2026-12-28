import { defineCollection, z } from '@nuxt/content'

const linkSchema = z.object({
  label: z.string().nonempty(),
  to: z.string().nonempty()
})

const calloutSchema = z.object({
  lines: z.array(z.string().nonempty()).nonempty(),
  description: z.string().nonempty()
})

export const collections = {
  content: defineCollection({
    source: 'index.yml',
    type: 'page',
    schema: z.object({
      hero: z.object({
        heading: z.string().nonempty(),
        wordmark: z.object({
          outline: z.string().nonempty(),
          solid: z.string().nonempty()
        }),
        left: calloutSchema,
        right: calloutSchema,
        primaryCta: linkSchema,
        secondaryCta: linkSchema,
        status: z.object({
          label: z.string().nonempty(),
          description: z.string().nonempty()
        }),
        hints: z.object({
          idle: z.string().nonempty(),
          touch: z.string().nonempty(),
          active: z.string().nonempty()
        }),
        figure: z.object({
          base: z.string().nonempty(),
          vr: z.string().optional(),
          alt: z.string().nonempty(),
          width: z.number(),
          height: z.number()
        })
      })
    })
  })
}
