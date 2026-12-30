import {defineArrayMember, defineField} from 'sanity'

interface CollaboratorsFieldOptions {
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

  /**
   * Collaboration type value that makes this field visible.
   */
  visibleWhen?: string

  group?: string
}

/**
 * Creates a reusable array of project collaborator objects.
 *
 * Each entry references a standalone collaborator document
 * and stores their project-specific role and contribution.
 *
 * The field is conditionally displayed based on the document's
 * collaboration type.
 *
 * @param options - Optional field configuration.
 * @returns A reusable Sanity collaborators field.
 */
export const collaboratorsField = ({
  name = 'collaborators',
  title = 'Collaborators',
  description = 'Add the artists, organizers, organizations, collectives, or other contributors involved in this project.',
  visibleWhen = 'collaborative',
  group,
}: CollaboratorsFieldOptions = {}) =>
  defineField({
    name,
    title,
    type: 'array',
    description,
    group,
    hidden: ({document}) => document?.collaborationType !== visibleWhen,
    of: [
      defineArrayMember({
        type: 'contentCollaborator',
      }),
    ],
  })
