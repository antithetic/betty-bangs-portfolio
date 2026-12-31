import {defineField} from 'sanity'

/** Options for {@link visibilityField}. */
interface IsPublicFieldOptions {
  /** Schema field name. @default 'isPublic' */
  name?: string
  /** Label shown to editors. @default 'Publicly Visible' */
  title?: string
  /** Guidance shown to editors. */
  description?: string
  /** Value for new documents. @default false */
  initialValue?: boolean
  /** Field group (tab). */
  group?: string
  /** Fieldset, for side-by-side layouts. */
  fieldset?: string
}

/**
 * Creates a reusable boolean field controlling whether content
 * should appear on the public-facing website.
 *
 * Independent of Sanity's publishing workflow: website queries
 * must filter on this field.
 *
 * @param options - Optional field configuration.
 * @returns A Sanity boolean field definition.
 */
export const visibilityField = ({
  name = 'isPublic',
  title = 'Publicly Visible',
  description = 'Turn on to show this on the website. Turn off to hide it without deleting it. Changes take effect after publishing.',
  initialValue = false,
  group,
  fieldset,
}: IsPublicFieldOptions = {}) =>
  defineField({
    name,
    title,
    type: 'boolean',
    description,
    group,
    fieldset,
    initialValue,
  })
