import {ImageIcon} from '@sanity/icons/Image'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {categoryReferenceField} from '../common/categoryReferenceField'
import {collaborationTypeField} from '../common/collaborationTypeField'
import {collaboratorsField} from '../common/collaboratorsField'
import {contentField} from '../common/contentField'
import {coverImageField} from '../common/coverImageField'
import {
  ARTWORK_FIELD_GROUPS,
  ARTWORK_MEDIUMS,
  AVAILABILITY_OPTIONS,
} from '../common/definitions'
import {imageGalleryField} from '../common/imageGalleryField'
import {seoField} from '../common/seoField'
import {tagReferenceField} from '../common/tagReferenceField'

/** Alternative text field shared by the artwork images. */
const altField = defineField({
  name: 'alt',
  title: 'Alternative Text',
  type: 'string',
  description: 'Briefly describe the image for people using screen readers.',
  validation: (Rule) =>
    Rule.required().warning('Add alternative text for accessibility.'),
})

/** An individual artwork or one-off piece. */
export const artwork = defineType({
  name: 'artwork',
  title: 'Artwork',
  type: 'document',
  icon: ImageIcon,
  groups: ARTWORK_FIELD_GROUPS,
  description: 'A single piece. Use Project for a larger body of work.',

  fields: [
    /** Name of the piece. */
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'basics',
      description: 'The name of the piece. If it has none, use "Untitled".',
      validation: (Rule) => Rule.required(),
    }),
    /** Web address ending. */
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'basics',
      description:
        'The web address ending. Click "Generate" after entering a title.',
      options: {source: 'title', maxLength: 96},
      validation: (Rule) => Rule.required(),
    }),
    /** Primary image, used in listings and link previews. */
    coverImageField({
      title: 'Main Image',
      description:
        'Upload the best full view of the artwork. It appears in listings and link previews.',
      group: 'media',
    }),

    /** Additional views of the artwork. */
    imageGalleryField({
      title: 'Image Gallery',
      description:
        'Optional. Add close-ups, other angles or process shots, and drag to reorder them.',
      group: 'media',
    }),
    /** Year of creation. */
    defineField({
      name: 'year',
      title: 'Year',
      type: 'number',
      group: 'basics',
      description:
        'The year it was made, such as 2025. Leave empty if unknown.',
      validation: (Rule) => Rule.integer().min(1900).max(2100),
    }),
    /** One or more mediums; at least one is required. */
    defineField({
      name: 'mediums',
      title: 'Medium',
      type: 'array',
      group: 'basics',
      description:
        'Choose every medium that applies. At least one is required.',
      of: [defineArrayMember({type: 'string'})],
      options: {list: [...ARTWORK_MEDIUMS]},
      validation: (Rule) =>
        Rule.required().min(1).unique().error('Select at least one medium.'),
    }),

    /** Short summary. */
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'text',
      rows: 3,
      group: 'about',
      description:
        'Optional. One to three sentences, used in listings and link previews.',
    }),
    contentField({
      title: 'Artwork Story',
      description:
        'Optional. Share the inspiration, process, materials and meaning behind this artwork.',
      group: 'about',
    }),
    categoryReferenceField({
      title: 'Artwork Types',
      group: 'about',
      description:
        'Select the categories that describe this artwork or how it is presented.',
    }),
    tagReferenceField({
      title: 'Artwork Tags',
      group: 'about',
      description:
        'Select existing tags for the themes, subject and style of this artwork.',
    }),

    /** Materials used. */
    defineField({
      name: 'materials',
      title: 'Materials',
      type: 'string',
      group: 'specs',
      description: 'For example: "Acrylic and collage on canvas".',
    }),
    /** Physical size. */
    defineField({
      name: 'dimensions',
      title: 'Dimensions',
      type: 'string',
      group: 'specs',
      description: 'Height × width × depth with units, such as "24 × 36 in".',
    }),
    /** Edition number. */
    defineField({
      name: 'edition',
      title: 'Edition',
      type: 'string',
      group: 'specs',
      description:
        'For prints or multiples, such as "2 of 25". Leave empty for one-off pieces.',
    }),
    /** Acquisition status; required. */
    defineField({
      name: 'availability',
      title: 'Availability',
      type: 'string',
      group: 'specs',
      initialValue: 'notForSale',
      description: 'Choose whether visitors can acquire this piece.',
      options: {list: [...AVAILABILITY_OPTIONS], layout: 'radio'},
      validation: (Rule) =>
        Rule.required().error('Select an availability status.'),
    }),

    /** Project this piece belongs to. */
    defineField({
      name: 'project',
      title: 'Related Project',
      type: 'reference',
      group: 'connections',
      description: 'Optional. Choose the project this piece belongs to.',
      to: [{type: 'project'}],
    }),
    collaborationTypeField({
      title: 'Artwork Collaboration',
      description: 'Choose whether this piece was made alone or with others.',
      group: 'connections',
    }),
    collaboratorsField({
      title: 'Collaborators',
      description: 'Add anyone who helped make this piece, and their roles.',
      group: 'connections',
    }),

    /** Whether the artwork is live on the website. */
    defineField({
      name: 'isActive',
      title: 'Live on Site',
      type: 'boolean',
      group: 'basics',
      initialValue: false,
      description:
        'Turn on to show this artwork on the website. Turn off to hide it without deleting it. Changes take effect after publishing.',
    }),

    /** Whether the artwork is highlighted in featured sections. */
    defineField({
      name: 'isFeatured',
      title: 'Featured Artwork',
      type: 'boolean',
      group: 'basics',
      initialValue: false,
      description:
        'Turn on to highlight this artwork in featured sections of the website.',
    }),
    seoField(),
  ],

  orderings: [
    {
      title: 'Newest first',
      name: 'yearDesc',
      by: [{field: 'year', direction: 'desc'}],
    },
  ],

  /** List preview: title with featured star, then year, mediums and availability. */
  preview: {
    select: {
      title: 'title',
      year: 'year',
      medium0: 'mediums.0',
      medium1: 'mediums.1',
      availability: 'availability',
      isFeatured: 'isFeatured',
      media: 'image',
    },
    prepare({title, year, medium0, medium1, availability, isFeatured, media}) {
      const mediums = [medium0, medium1]
        .filter(Boolean)
        .map(
          (value) =>
            ARTWORK_MEDIUMS.find((option) => option.value === value)?.title ||
            value,
        )
        .join(', ')

      const status = AVAILABILITY_OPTIONS.find(
        (option) => option.value === availability,
      )?.title

      return {
        title: `${title || 'Untitled artwork'}${isFeatured ? ' ★' : ''}`,
        subtitle: [year, mediums, status].filter(Boolean).join(' · '),
        media: media || ImageIcon,
      }
    },
  },
})
