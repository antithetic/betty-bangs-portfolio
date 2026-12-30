import {defineField, defineArrayMember} from 'sanity'

/**
 * Configuration options for the reusable Tag reference field.
 */
interface TagReferenceFieldOptions {
  /**
   * Schema field name.
   *
   * Keep this as `tags` across document types where possible so GROQ queries
   * and frontend data structures remain consistent.
   *
   * @default 'tags'
   */
  name?: string

  /**
   * Label displayed to editors in Sanity Studio.
   *
   * Examples: 'Project Tags', 'Artwork Tags', or 'Event Tags'.
   *
   * @default 'Tags'
   */
  title?: string

  /**
   * Editor-facing guidance explaining which tags should be selected.
   *
   * @default General guidance for selecting centralized tags.
   */
  description?: string

  group?: string
}

/**
 * Creates a reusable array field containing references to centralized Tag
 * documents.
 *
 * Only active Tag documents are offered when editors add a new reference.
 * Existing references to inactive tags are retained.
 *
 * The field stores true Sanity document references rather than copied tag
 * objects, allowing tag metadata to be managed centrally.
 *
 * @example
 * //Project schema
 * tagReferenceField({
 *   title: 'Project Tags',
 *   description:
 *     'Select tags that describe this project, its themes, subject matter, and cultural relevance.',
 * })
 *
 * @example
 * // Artwork schema
 * tagReferenceField({
 *   title: 'Artwork Tags',
 *   description:
 *     'Select tags that describe the artwork, its artistic themes, cultural influences, and subject matter.',
 * })
 *
 * @example
 * // Use defaults
 * tagReferenceField()
 *
 * @param options - Optional configuration for the field.
 * @returns A Sanity array field definition containing Tag references.
 */
export const tagReferenceField = ({
  name = 'tags',
  title = 'Tags',
  description = 'Select one or more tags that describe this content. Choose from the centralized Tag library to maintain consistency across the website.',
  group,
}: TagReferenceFieldOptions = {}) =>
  defineField({
    name,
    title,
    type: 'array',
    description,
    group,
    of: [
      defineArrayMember({
        type: 'reference',
        to: [{type: 'tag'}],
        options: {
          filter: 'isActive == true',
        },
      }),
    ],
    validation: (Rule) => Rule.unique(),
  })
