import {defineField, defineArrayMember} from 'sanity'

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
  description = 'Add images related to this document or entity. Arrange them in the desired display order.',
  group,
}: ImageGalleryFieldOptions = {}) =>
  defineField({
    name,
    title,
    type: 'array',
    group,
    description,
    of: [
      defineArrayMember({
        type: 'image',
        options: {
          hotspot: true,
        },
        fields: [
          defineField({
            name: 'alt',
            title: 'Alternative Text',
            type: 'string',
            description:
              'Describe the image for accessibility and screen readers.',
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
