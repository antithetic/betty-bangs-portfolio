import {UserIcon} from '@sanity/icons/User'
import {Flex, Box} from '@sanity/ui'
import type {PreviewProps} from 'sanity'

/**
 * Extended preview props for project collaborators.
 */
interface CollaboratorEntryPreviewProps extends PreviewProps {
  roles?: string[]
}

/**
 * Custom preview for project collaborators.
 *
 * Displays the referenced collaborator's profile image,
 * name, and project-specific roles.
 *
 * Multiple roles are displayed as a comma-separated subtitle.
 *
 * Falls back to the Sanity UserIcon when no profile image
 * has been provided.
 */
export function CollaboratorEntryPreview(props: CollaboratorEntryPreviewProps) {
  const roles = Array.isArray(props.roles)
    ? props.roles.join(', ')
    : undefined

  const previewProps: PreviewProps = {
    ...props,
    subtitle: roles || props.subtitle,
    media: props.media || <UserIcon />,
  }

  return (
    <Flex align="center" gap={2}>
      <Box flex={1}>
        {props.renderDefault(previewProps)}
      </Box>
    </Flex>
  )
}