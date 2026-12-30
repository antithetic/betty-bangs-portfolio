import {defineField} from 'sanity'

/**
 * A selectable status option for the reusable Status field.
 */
interface StatusOption {
  /**
   * Label displayed to editors in Sanity Studio.
   */
  title: string

  /**
   * Stored value for the selected status.
   */
  value: string
}

/**
 * Configuration options for the reusable Status field.
 */
interface StatusFieldOptions {
  /**
   * Schema field name.
   *
   * @default 'status'
   */
  name?: string

  /**
   * Label displayed to editors in Sanity Studio.
   *
   * @default 'Status'
   */
  title?: string

  /**
   * Editor-facing guidance explaining the purpose of the field.
   *
   * @default General editorial status guidance.
   */
  description?: string

  /**
   * Available editorial status options.
   *
   * @default Draft, In Progress, Ready for Review, Complete, Archived.
   */
  options?: StatusOption[]

  /**
   * Initial status assigned to new documents.
   *
   * @default 'draft'
   */
  initialValue?: string

  /**
   * Presentation style for the status options.
   *
   * @default 'radio'
   */
  layout?: 'radio' | 'dropdown'

  group?: string
}

/**
 * Creates a reusable string field for tracking the editorial lifecycle
 * of a document.
 *
 * This field is independent of Sanity's native publishing workflow
 * and the document's public-facing visibility.
 *
 * @example
 * statusField({
 *   title: 'Project Status',
 *   description:
 *     'Track the editorial progress of this project.',
 * })
 *
 * @example
 * statusField({
 *   title: 'Artwork Status',
 *   options: [
 *     {title: 'Draft', value: 'draft'},
 *     {title: 'Complete', value: 'complete'},
 *     {title: 'Archived', value: 'archived'},
 *   ],
 *   initialValue: 'draft',
 * })
 *
 * @example
 * // Use default configuration
 * statusField()
 *
 * @param options - Optional configuration for the field.
 * @returns A Sanity string field definition with selectable status options.
 */
export const statusField = ({
  name = 'status',
  title = 'Status',
  description = 'Select the current editorial status of this content. This field tracks its progress through the content creation and review process.',
  options = [
    {title: 'Draft', value: 'draft'},
    {title: 'In Progress', value: 'inProgress'},
    {title: 'Ready for Review', value: 'readyForReview'},
    {title: 'Complete', value: 'complete'},
    {title: 'Archived', value: 'archived'},
  ],
  initialValue = 'draft',
  layout = 'radio',
  group,
}: StatusFieldOptions = {}) =>
  defineField({
    name,
    title,
    type: 'string',
    description,
    group,
    initialValue,
    options: {
      list: options,
      layout,
    },
    validation: (Rule) =>
      Rule.required().custom((value) => {
        if (!value) return true

        const allowedValues = options.map((option) => option.value)

        return allowedValues.includes(value)
          ? true
          : 'Please select a valid status.'
      }),
  })
