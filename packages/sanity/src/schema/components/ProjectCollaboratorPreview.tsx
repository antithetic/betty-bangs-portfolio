
import {UserIcon} from '@sanity/icons/User'
import {Flex, Box} from '@sanity/ui'
import type {PreviewProps} from 'sanity'

/**
 * Custom preview for project collaborators.
 *
 * Displays the referenced collaborator's profile image,
 * name, and project-specific role.
 *
 * Falls back to the Sanity UserIcon when no profile image
 * has been provided.
 */
export function ProjectCollaboratorPreview(props: PreviewProps) {
  const previewProps: PreviewProps = {
    ...props,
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
