import {defineArrayMember, defineField} from 'sanity'

/** Options for {@link imageGalleryField}. */
interface ImageGalleryFieldOptions {
  name?: string
  title?: string
  description?: string
  group?: string
}

/**
 * Creates a reusable image gallery field.
 *
 * Stores a collection of images documenting a document
 * or entity.
 *
 * Each image supports hotspot positioning, alternative
 * text, captions, and optional image credits.
 *
 * @param options - Optional field configuration.
 * @returns A reusable Sanity image gallery field.
 */
export const imageGalleryField = ({
  name = 'gallery',
  title = 'Image Gallery',
  description = 'Add images related to this document or entity. Drag to arrange them in the display order.',
  group,
}: ImageGalleryFieldOptions = {}) =>
  defineField({
    name,
    title,
    type: 'array',
    group,
    description,
    options: {
      layout: 'grid',
    },
    of: [
      defineArrayMember({
        type: 'image',
        options: {
          hotspot: true,
        },
        validation: (Rule) =>
          Rule.required()
            .assetRequired()
            .error('Upload an image or remove this empty item.'),
        fields: [
          defineField({
            name: 'alt',
            title: 'Alternative Text',
            type: 'string',
            description:
              'Describe the image for accessibility and screen readers.',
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
            description: 'Optional caption describing the image.',
          }),
          defineField({
            name: 'credit',
            title: 'Image Credit',
            type: 'string',
            description:
              'Credit the photographer or image creator, if applicable.',
          }),
        ],
      }),
    ],
  })
