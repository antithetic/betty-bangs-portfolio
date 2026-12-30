import {defineField} from 'sanity'

/**
 * Configuration options for the reusable Collaboration Type field.
 */
interface CollaborationTypeFieldOptions {
  /**
   * Schema field name.
   *
   * @default 'collaborationType'
   */
  name?: string

  /**
   * Label displayed to editors in Sanity Studio.
   *
   * @default 'Collaboration Type'
   */
  title?: string

  /**
   * Editor-facing guidance explaining how to classify the project.
   *
   * @default General collaboration guidance.
   */
  description?: string

  /**
   * Initial collaboration type assigned to new documents.
   *
   * @default 'solo'
   */
  initialValue?: 'solo' | 'collaborative'

  /**
   * Presentation style for the available options.
   *
   * @default 'radio'
   */
  layout?: 'radio' | 'dropdown'

  group?: string
}

/**
 * Creates a reusable string field for identifying whether a project
 * was completed independently or collaboratively.
 *
 * @example
 * collaborationTypeField({
 *   title: 'Project Collaboration',
 * })
 *
 * @example
 * collaborationTypeField()
 *
 * @param options - Optional configuration for the field.
 * @returns A Sanity string field definition.
 */
export const collaborationTypeField = ({
  name = 'collaborationType',
  title = 'Collaboration Type',
  description = 'Indicate whether this project was created independently or in collaboration with other artists, organizers, organizations, or contributors.',
  initialValue = 'solo',
  layout = 'radio',
  group,
}: CollaborationTypeFieldOptions = {}) =>
  defineField({
    name,
    title,
    type: 'string',
    description,
    initialValue,
    group,
    options: {
      list: [
        {title: 'Solo', value: 'solo'},
        {title: 'Collaborative', value: 'collaborative'},
      ],
      layout,
    },
    validation: (Rule) =>
      Rule.required().custom((value) => {
        if (value === 'solo' || value === 'collaborative') {
          return true
        }

        return 'Please select a valid collaboration type.'
      }),
  })
