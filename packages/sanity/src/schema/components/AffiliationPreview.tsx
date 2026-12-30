import {SchemaIcon} from '@sanity/icons/Schema'
import {Flex, Box} from '@sanity/ui'
import type {PreviewProps} from 'sanity'

/**
 * Extended preview props for document affiliations.
 */
interface AffiliationPreviewProps extends PreviewProps {
  involvementType?: string[]
}

/**
 * Custom preview for document affiliations.
 *
 * Displays the affiliation's logo or image,
 * name, and document-specific involvement types.
 *
 * Multiple involvement types are displayed as a
 * comma-separated subtitle.
 *
 * Falls back to the Sanity SchemaIcon when no image
 * has been provided.
 */
export function AffiliationPreview(props: AffiliationPreviewProps) {
  const involvementTypes = Array.isArray(props.involvementType)
    ? props.involvementType.join(', ')
    : undefined

  const previewProps: PreviewProps = {
    ...props,
    subtitle: involvementTypes || props.subtitle,
    media: props.media || <SchemaIcon />,
  }

  return (
    <Flex align="center" gap={2}>
      <Box flex={1}>
        {props.renderDefault(previewProps)}
      </Box>
    </Flex>
  )
}