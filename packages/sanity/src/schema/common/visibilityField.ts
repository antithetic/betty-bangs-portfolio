import {defineField} from 'sanity'

/**
 * Configuration options for the reusable public visibility field.
 */
interface IsPublicFieldOptions {
  /**
   * Schema field name.
   *
   * @default 'isPublic'
   */
  name?: string

  /**
   * Label displayed to editors in Sanity Studio.
   *
   * @default 'Publicly Visible'
   */
  title?: string

  /**
   * Editor-facing guidance explaining the purpose of this field.
   *
   * @default Public visibility guidance.
   */
  description?: string

  /**
   * Initial value assigned to new documents.
   *
   * @default false
   */
  initialValue?: boolean

  group?: string
}

/**
 * Creates a reusable boolean field controlling whether content
 * should appear on the public-facing website.
 *
 * This field is independent of Sanity's native publishing workflow.
 * Frontend queries must explicitly filter by this field.
 *
 * @example
 * isPublicField()
 *
 * @example
 * isPublicField({
 *   title: 'Show Artwork',
 *   description: 'Display this artwork in the public gallery.',
 *   initialValue: false,
 * })
 *
 * @param options - Optional configuration for the field.
 * @returns A Sanity boolean field definition.
 */
export const visibilityField = ({
  name = 'isPublic',
  title = 'Publicly Visible',
  description = 'When enabled, this content can appear on the public-facing website.',
  initialValue = false,
  group,
}: IsPublicFieldOptions = {}) =>
  defineField({
    name,
    title,
    type: 'boolean',
    description,
    group,
    initialValue,
  })
