import {defineField, defineArrayMember} from 'sanity'

/**
 * Configuration options for the reusable Category reference field.
 */
interface CategoryReferenceFieldOptions {
  /**
   * Schema field name.
   *
   * Keep this consistent across document types where possible to make
   * GROQ queries and frontend data structures predictable.
   *
   * @default 'categories'
   */
  name?: string

  /**
   * Label displayed to editors in Sanity Studio.
   *
   * Examples: 'Project Types', 'Artwork Categories', or 'Event Categories'.
   *
   * @default 'Categories'
   */
  title?: string

  /**
   * Editor-facing guidance explaining which categories should be selected.
   *
   * @default General guidance for selecting centralized categories.
   */
  description?: string

  group?: string
}

/**
 * Creates a reusable array field containing references to centralized
 * Category documents.
 *
 * Editors can select multiple categories to classify a document.
 * Only active Category documents are available when adding new references.
 * Existing references to inactive categories are retained.
 *
 * The field stores true Sanity document references rather than copied
 * category objects, allowing category information to be managed centrally.
 *
 * @example
 * // Project schema
 * categoryReferenceField({
 *   title: 'Project Types',
 *   description:
 *     'Select categories that describe the type of work, activity, or presentation represented by this project.',
 * })
 *
 * @example
 * // Artwork schema
 * categoryReferenceField({
 *   title: 'Artwork Categories',
 *   description:
 *     'Select categories that best classify this artwork and its creative format.',
 * })
 *
 * @example
 * // Use defaults
 * categoryReferenceField()
 *
 * @param options - Optional configuration for the field.
 * @returns A Sanity array field definition containing Category references.
 */
export const categoryReferenceField = ({
  name = 'categories',
  title = 'Categories',
  description = 'Select one or more categories that classify this content. Choose from the centralized Category list to maintain consistency across the website.',
  group,
}: CategoryReferenceFieldOptions = {}) =>
  defineField({
    name,
    title,
    type: 'array',
    group,
    description,
    of: [
      defineArrayMember({
        type: 'reference',
        to: [{type: 'category'}],
        options: {
          filter: () => ({
            filter: 'isActive == true',
          }),
        },
      }),
    ],
    validation: (Rule) => Rule.unique(),
  })
