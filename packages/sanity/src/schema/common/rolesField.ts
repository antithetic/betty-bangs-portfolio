import {defineArrayMember, defineField} from 'sanity'

import {ROLE_OPTIONS} from './definitions'

interface RoleFieldOptions {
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
 * Creates a reusable array field for selecting roles.
 *
 * Uses the shared ROLE_OPTIONS definition so role choices
 * remain consistent across schemas.
 *
 * @param options - Optional field configuration.
 * @returns A reusable Sanity role field.
 */
export const rolesField = ({
  name = 'roles',
  title = "Collaborator's Role",
  description = 'Select creative, organizational, curatorial, or leadership roles.',
  group,
}: RoleFieldOptions = {}) =>
  defineField({
    name,
    title,
    type: 'array',
    description,
    group,
    of: [
      defineArrayMember({
        type: 'string',
        options: {
          list: [...ROLE_OPTIONS],
        },
      }),
    ],
    validation: (Rule) => Rule.unique(),
  })
