import {defineField} from 'sanity'

/**
 * Configuration options for the reusable date fields.
 */
interface DateFieldsOptions {
  /** Label for the primary/start date field. */
  startTitle?: string

  /** Description for the primary/start date field. */
  startDescription?: string

  /** Label for the end date field. */
  endTitle?: string

  /** Description for the end date field. */
  endDescription?: string

  /** Label for the boolean controlling the end date. */
  endToggleTitle?: string
}

/**
 * Available date specificity options.
 *
 * - `year`: Only the year is known (e.g. 2022).
 * - `month`: The month and year are known (e.g. October 2022).
 * - `day`: The exact date is known (e.g. October 12, 2022).
 */
const dateSpecificityOptions = [
  {title: 'Year (2022)', value: 'year'},
  {title: 'Month (October 2022)', value: 'month'},
  {title: 'Day (October 12, 2022)', value: 'day'},
]

/**
 * Shared description for date specificity fields.
 */
const dateSpecificityDescription =
  'Choose how specific the date information is. Select Year if only the year is known, Month if the month and year are known, or Day if the exact date is known.'

/**
 * Creates a reusable set of flat Sanity date fields.
 *
 * Includes:
 * - A required start date.
 * - Start date specificity.
 * - A boolean to enable an optional end date.
 * - An optional end date with chronological validation.
 * - End date specificity.
 *
 * Date fields remain at the document root rather than being
 * nested inside a Sanity object.
 *
 * @param options - Optional field labels and descriptions.
 *
 * @returns An array of Sanity field definitions.
 *
 * @example
 * Default project dates
 * ...dateFields()
 *
 * @example
 * Customized exhibition dates
 * ...dateFields({
 *   startTitle: 'Opening Date',
 *   startDescription: 'When the exhibition opened.',
 *   endTitle: 'Closing Date',
 *   endDescription: 'When the exhibition closed.',
 *   endToggleTitle: 'Does this exhibition have a closing date?',
 * })
 */
export const dateFields = ({
  startTitle = 'Start Date',
  startDescription = 'When this project took place or began.',
  endTitle = 'End Date',
  endDescription = 'Date when this project finished.',
  endToggleTitle = 'Does this project have an end date?',
}: DateFieldsOptions = {}) => [
  defineField({
    name: 'date',
    title: startTitle,
    description: startDescription,
    type: 'date',
    validation: (Rule) => Rule.required(),
  }),

  defineField({
    name: 'dateSpecificity',
    title: 'Date Specificity',
    description: dateSpecificityDescription,
    type: 'string',
    initialValue: 'day',
    options: {
      list: dateSpecificityOptions,
      layout: 'radio',
    },
  }),

  defineField({
    name: 'projectDateEnd',
    title: endToggleTitle,
    type: 'boolean',
    initialValue: false,
  }),

  defineField({
    name: 'endDate',
    title: endTitle,
    description: endDescription,
    type: 'date',
    hidden: ({document}) => !document?.projectDateEnd,
    validation: (Rule) =>
      Rule.custom((endDate, context) => {
        if (!endDate) return true

        const document = context.document as
          {date?: string; projectDateEnd?: boolean} | undefined

        if (!document?.projectDateEnd) return true
        if (!document.date) return true

        return endDate >= document.date
          ? true
          : 'End date cannot be before the start date.'
      }),
  }),

  defineField({
    name: 'endDateSpecificity',
    title: 'End Date Specificity',
    description: dateSpecificityDescription,
    type: 'string',
    initialValue: 'day',
    hidden: ({document}) => !document?.projectDateEnd,
    options: {
      list: dateSpecificityOptions,
      layout: 'radio',
    },
  }),
]
