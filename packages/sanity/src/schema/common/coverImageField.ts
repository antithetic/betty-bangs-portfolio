import {defineField} from 'sanity'

/** Options for {@link coverImageField}. */
interface CoverImageFieldOptions {
  name?: string
  title?: string
  description?: string
  group?: string
  /** Blocks publishing until an image is added. Defaults to `false`. */
  required?: boolean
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
  required = false,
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
    validation: (Rule) =>
      required
        ? Rule.required()
            .assetRequired()
            .error('Add an image before publishing.')
        : Rule,
    fields: [
      defineField({
        name: 'alt',
        title: 'Alternative Text',
        type: 'string',
        description: 'Describe the image for accessibility and screen readers.',
        validation: (Rule) =>
          Rule.custom((alt, context) => {
            const image = context.parent as {asset?: unknown} | undefined
            return image?.asset && !alt
              ? 'Add alternative text for accessibility.'
              : true
          }).warning(),
      }),
      defineField({
        name: 'caption',
        title: 'Caption',
        type: 'string',
        description: 'Optional caption for the cover image.',
      }),
    ],
  })
