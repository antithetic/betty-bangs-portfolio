import {defineField, defineArrayMember} from 'sanity'

interface AffiliationsFieldOptions {
  /**
   * Name used to store the field in Sanity.
   */
  name?: string

  /**
   * Label displayed to editors in Sanity Studio.
   */
  title?: string

  /**
   * Description displayed below the field in Sanity Studio.
   */
  description?: string

  group?: string
}

/**
 * Creates a reusable array of affiliation entries.
 *
 * Each entry references a standalone affiliation document
 * and stores its document-specific involvement type and details.
 *
 * @param options - Optional field configuration.
 * @returns A reusable Sanity affiliations field.
 */
export const affiliationsField = ({
  name = 'affiliations',
  title = 'Affiliations & Support',
  description = 'Add the organizations, galleries, businesses, sponsors, venues, and other entities that helped develop, support, or bring this work to completion.',
  group,
}: AffiliationsFieldOptions = {}) =>
  defineField({
    name,
    title,
    type: 'array',
    description,
    group,
    of: [
      defineArrayMember({
        type: 'affiliationEntry',
      }),
    ],
  })
