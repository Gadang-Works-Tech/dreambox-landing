import { defineCollection, z } from '@nuxt/content'

const createEnum = (options: [string, ...string[]]) => z.enum(options)

const createLinkSchema = () => z.object({
  label: z.string().nonempty(),
  to: z.string().nonempty(),
  icon: z.string().optional().editor({ input: 'icon' }),
  trailingIcon: z.string().optional().editor({ input: 'icon' }),
  size: createEnum(['xs', 'sm', 'md', 'lg', 'xl']).optional(),
  trailing: z.boolean().optional(),
  target: createEnum(['_blank', '_self']).optional(),
  color: createEnum(['primary', 'secondary', 'neutral', 'error', 'warning', 'success', 'info']).optional(),
  variant: createEnum(['solid', 'outline', 'subtle', 'soft', 'ghost', 'link']).optional()
})

export const collections = {
  content: defineCollection({
    source: 'index.yml',
    type: 'page',
    schema: z.object({
      hero: z.object({
        headline: z.string().optional(),
        links: z.array(createLinkSchema())
      }),
      solutions: z.object({
        eyebrow: z.string().nonempty(),
        title: z.string().nonempty(),
        items: z.array(z.object({
          video: z.string().nonempty(),
          thumbnail: z.string().optional(),
          alt: z.string().nonempty(),
          module: z.string().nonempty(),
          title: z.string().nonempty(),
          hud: z.string().nonempty(),
          description: z.string().nonempty(),
          points: z.array(z.string().nonempty())
        }))
      })
    })
  })
}
