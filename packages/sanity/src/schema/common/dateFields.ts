import {defineField} from 'sanity'

import {
  createHumanReadableDateInput,
  type DatePreviewFormatter,
} from '../components/HumanReadableDateInput'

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

  /** Sanity field group to assign all date fields to. */
  group?: string

  /** Custom preview sentence for the start date. */
  startPreview?: DatePreviewFormatter

  /** Custom preview sentence for the end date. */
  endPreview?: DatePreviewFormatter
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
 * - A required start date with a human-readable preview.
 * - Start date specificity.
 * - A boolean to enable an optional end date.
 * - An optional end date with chronological validation and preview.
 * - End date specificity.
 *
 * Date fields remain at the document root rather than being
 * nested inside a Sanity object.
 *
 * All fields can optionally be assigned to the same Sanity group.
 *
 * @param options - Optional field labels, descriptions, group, and preview formatting.
 * @returns An array of Sanity field definitions.
 *
 * @example
 * Default project dates
 * ...dateFields()
 *
 * @example
 * Assign dates to a group
 * ...dateFields({group: 'details'})
 *
 * @example
 * Customized exhibition dates
 * ...dateFields({
 *   startTitle: 'Opening Date',
 *   startDescription: 'When the exhibition opened.',
 *   endTitle: 'Closing Date',
 *   endDescription: 'When the exhibition closed.',
 *   endToggleTitle: 'Does this exhibition have a closing date?',
 *   group: 'details',
 *   startPreview: (date, specificity) =>
 *     `This exhibition opens ${specificity === 'day' ? 'on' : 'in'} ${date}.`,
 *   endPreview: (date, specificity) =>
 *     `This exhibition closes ${specificity === 'day' ? 'on' : 'in'} ${date}.`,
 * })
 */
export const dateFields = ({
  startTitle = 'Start Date',
  startDescription = 'When this project took place or began.',
  endTitle = 'End Date',
  endDescription = 'Date when this project finished.',
  endToggleTitle = 'Does this project have an end date?',
  group,

  startPreview = (date, specificity, status) => {
    const preposition = specificity === 'day' ? 'on' : 'in'

    switch (status) {
      case 'past':
        return `This project took place ${preposition} ${date}.`

      case 'present':
        return `This project takes place ${preposition} ${date}.`

      case 'future':
        return `This project will take place ${preposition} ${date}.`
    }
  },

  endPreview = (date, specificity, status) => {
    const preposition = specificity === 'day' ? 'on' : 'in'

    switch (status) {
      case 'past':
        return `This project ended ${preposition} ${date}.`

      case 'present':
        return `This project ends ${preposition} ${date}.`

      case 'future':
        return `This project will end ${preposition} ${date}.`
    }
  },
}: DateFieldsOptions = {}) => [
  defineField({
    name: 'date',
    title: startTitle,
    description: startDescription,
    type: 'date',
    group,
    components: {
      input: createHumanReadableDateInput('dateSpecificity', startPreview),
    },
    validation: (Rule) => Rule.required(),
  }),

  defineField({
    name: 'dateSpecificity',
    title: 'Date Specificity',
    description: dateSpecificityDescription,
    type: 'string',
    group,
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
    group,
    initialValue: false,
  }),

  defineField({
    name: 'endDate',
    title: endTitle,
    description: endDescription,
    type: 'date',
    group,
    components: {
      input: createHumanReadableDateInput('endDateSpecificity', endPreview),
    },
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
    group,
    initialValue: 'day',
    hidden: ({document}) => !document?.projectDateEnd,
    options: {
      list: dateSpecificityOptions,
      layout: 'radio',
    },
  }),
]
