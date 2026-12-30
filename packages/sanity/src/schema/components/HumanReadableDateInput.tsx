
import {Stack, Text} from '@sanity/ui'
import {useFormValue, type DateInputProps} from 'sanity'

export type DateSpecificity = 'year' | 'month' | 'day'

export type DateTemporalStatus = 'past' | 'present' | 'future'

/**
 * Creates the contextual sentence displayed above a date input.
 */
export type DatePreviewFormatter = (
  formattedDate: string,
  specificity: DateSpecificity,
  temporalStatus: DateTemporalStatus,
) => string

/**
 * Returns today's date in the local timezone as YYYY-MM-DD.
 */
function getToday(): string {
  const today = new Date()

  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

/**
 * Determines whether a selected date is in the past,
 * present, or future based on its specificity.
 *
 * Year specificity compares years.
 * Month specificity compares years and months.
 * Day specificity compares the complete date.
 */
function getDateTemporalStatus(
  value: string,
  specificity: DateSpecificity,
): DateTemporalStatus {
  const precision = {
    year: 4,
    month: 7,
    day: 10,
  }[specificity]

  const selectedDate = value.slice(0, precision)
  const today = getToday().slice(0, precision)

  if (selectedDate < today) return 'past'
  if (selectedDate > today) return 'future'

  return 'present'
}

/**
 * Formats a Sanity date value according to its selected specificity.
 */
function formatHumanReadableDate(
  value: string | undefined,
  specificity: DateSpecificity = 'day',
): string | undefined {
  if (!value) return undefined

  const date = new Date(`${value}T00:00:00Z`)

  if (Number.isNaN(date.getTime())) return undefined

  if (specificity === 'year') {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      timeZone: 'UTC',
    }).format(date)
  }

  if (specificity === 'month') {
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(date)
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

/**
 * Creates a reusable Sanity date input with a contextual
 * human-readable date preview above the native date picker.
 *
 * @param specificityField - Name of the associated specificity field.
 * @param formatPreview - Function that generates the preview sentence.
 * @returns A Sanity date input component.
 */
export function createHumanReadableDateInput(
  specificityField: string,
  formatPreview: DatePreviewFormatter,
) {
  return function HumanReadableDateInput(props: DateInputProps) {
    const specificity = useFormValue([
      specificityField,
    ]) as DateSpecificity | undefined

    const selectedSpecificity = specificity || 'day'

    const formattedDate = formatHumanReadableDate(
      props.value,
      selectedSpecificity,
    )

    const temporalStatus = props.value
      ? getDateTemporalStatus(props.value, selectedSpecificity)
      : undefined

    const preview =
      formattedDate && temporalStatus
        ? formatPreview(
            formattedDate,
            selectedSpecificity,
            temporalStatus,
          )
        : undefined

    return (
      <Stack gap={2}>
        {preview && (
          <Stack gap={3}>
           

            <Text size={2} weight="medium">
              {preview}
            </Text>
          </Stack>
        )}

        {props.renderDefault(props)}
      </Stack>
    )
  }
}
