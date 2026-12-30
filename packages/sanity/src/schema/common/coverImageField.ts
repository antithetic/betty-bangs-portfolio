import {defineField} from 'sanity'

interface CoverImageFieldOptions {
  name?: string
  title?: string
  description?: string
  group?: string
}

/**
 * Creates a reusable cover image field.
 *
 * Stores the primary image used to represent a document
 * or entity across the website.
 *
 * Supports image cropping and hotspot positioning,
 * alternative text, and an optional caption.
 *
 * @param options - Optional field configuration.
 * @returns A reusable Sanity cover image field.
 */
export const coverImageField = ({
  name = 'coverImage',
  title = 'Cover Image',
  description = 'Select the primary image used to represent this document or entity.',
  group,
}: CoverImageFieldOptions = {}) =>
  defineField({
    name,
    title,
    type: 'image',
    group,
    description,
    options: {
      hotspot: true,
    },
    fields: [
      defineField({
        name: 'alt',
        title: 'Alternative Text',
        type: 'string',
        description: 'Describe the image for accessibility and screen readers.',
      }),
      defineField({
        name: 'caption',
        title: 'Caption',
        type: 'string',
        description: 'Optional caption for the cover image.',
      }),
    ],
  })
