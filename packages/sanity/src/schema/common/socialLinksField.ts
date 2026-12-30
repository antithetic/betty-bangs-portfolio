import {
  SiInstagram,
  SiTiktok,
  SiX,
  SiYoutube,
  SiFacebook,
  SiBluesky,
} from 'react-icons/si'

import {FaLinkedin} from 'react-icons/fa'
import {FiGlobe} from 'react-icons/fi'
import {defineField, defineArrayMember} from 'sanity'

/**
 * Maps social platform values to their respective icons.
 */
const platformIcons = {
  instagram: SiInstagram,
  tiktok: SiTiktok,
  twitter: SiX,
  linkedin: FaLinkedin,
  youtube: SiYoutube,
  facebook: SiFacebook,
  bluesky: SiBluesky,
  other: FiGlobe,
}
interface SocialLinksFieldOptions {
  name?: string
  title?: string
  description?: string
  group?: string
}

const socialPlatforms = [
  {title: 'Instagram', value: 'instagram'},
  {title: 'TikTok', value: 'tiktok'},
  {title: 'Twitter / X', value: 'twitter'},
  {title: 'LinkedIn', value: 'linkedin'},
  {title: 'YouTube', value: 'youtube'},
  {title: 'Facebook', value: 'facebook'},
  {title: 'Bluesky', value: 'bluesky'},
  {title: 'Other', value: 'other'},
]

/**
 * Expected URL domains for each supported social platform.
 */
const platformDomains: Record<string, string[]> = {
  instagram: ['instagram.com', 'www.instagram.com'],
  tiktok: ['tiktok.com', 'www.tiktok.com'],
  twitter: ['twitter.com', 'www.twitter.com', 'x.com', 'www.x.com'],
  linkedin: ['linkedin.com', 'www.linkedin.com'],
  youtube: ['youtube.com', 'www.youtube.com', 'youtu.be', 'www.youtu.be'],
  facebook: ['facebook.com', 'www.facebook.com', 'fb.com', 'www.fb.com'],
  bluesky: ['bsky.app', 'www.bsky.app'],
}

/**
 * Validates that a URL belongs to the selected social platform.
 */
const validateSocialUrl = (
  value: string | undefined,
  platform: string | undefined,
) => {
  if (!value || !platform || platform === 'other') return true

  let hostname: string

  try {
    hostname = new URL(value).hostname.toLowerCase()
  } catch {
    return 'Please enter a valid URL. If this is another website, select "Other" and add a custom link.'
  }

  const allowedDomains = platformDomains[platform]

  if (!allowedDomains) return true

  const matchesPlatform = allowedDomains.some(
    (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
  )

  if (!matchesPlatform) {
    const platformTitle =
      socialPlatforms.find((item) => item.value === platform)?.title || platform

    return `This URL does not appear to be a ${platformTitle} link. Please check the URL or select "Other" to add it as a custom website.`
  }

  return true
}

/**
 * Creates a reusable social links field.
 *
 * Supports common social media platforms and custom website links.
 *
 * @param options - Optional field configuration.
 * @returns A reusable Sanity social links field.
 */
export const socialLinksField = ({
  name = 'socialLinks',
  title = 'Social Links',
  description = 'Add social media profiles and other relevant websites.',
  group,
}: SocialLinksFieldOptions = {}) =>
  defineField({
    name,
    title,
    type: 'array',
    group,
    description,
    of: [
      defineArrayMember({
        name: 'socialLink',
        title: 'Social Link',
        type: 'object',
        fields: [
          defineField({
            name: 'platform',
            title: 'Platform',
            type: 'string',
            options: {
              list: socialPlatforms,
              layout: 'dropdown',
            },
            validation: (Rule) => Rule.required(),
          }),
          defineField({
            name: 'url',
            title: 'Profile URL',
            type: 'url',
            description: 'Enter the full URL to the social media profile.',
            hidden: ({parent}) => parent?.platform === 'other',
            // validation: (Rule) =>
            //   Rule.custom((value, context) => {
            //     const parent = context.parent as {platform?: string} | undefined

            //     if (parent?.platform === 'other') return true
            //     if (!value) return 'A profile URL is required.'

            //     return validateSocialUrl(value, parent?.platform)
            //   }),
            validation: (Rule, fieldContext) =>
              fieldContext?.hidden
                ? Rule.skip()
                : Rule.custom((value, context) => {
                    const parent = context.parent as
                      {platform?: string} | undefined

                    if (!value) return 'A profile URL is required.'

                    return validateSocialUrl(value, parent?.platform)
                  }),
          }),
          defineField({
            name: 'name',
            title: 'Website Name',
            type: 'string',
            description: 'Enter the name of the website or platform.',
            hidden: ({parent}) => parent?.platform !== 'other',
            validation: (Rule) =>
              Rule.custom((value, context) => {
                const parent = context.parent as {platform?: string} | undefined

                if (parent?.platform === 'other' && !value) {
                  return 'A website name is required.'
                }

                return true
              }),
          }),
          defineField({
            name: 'link',
            title: 'Website Link',
            type: 'url',
            description: 'Enter the full website URL.',
            hidden: ({parent}) => parent?.platform !== 'other',
            // validation: (Rule) =>
            //   Rule.custom((value, context) => {
            //     const parent = context.parent as {platform?: string} | undefined

            //     if (parent?.platform === 'other' && !value) {
            //       return 'A website link is required.'
            //     }

            //     return true
            //   }),
            validation: (Rule, fieldContext) =>
              fieldContext?.hidden
                ? Rule.skip()
                : Rule.custom((value, context) => {
                    const parent = context.parent as
                      {platform?: string} | undefined

                    if (parent?.platform === 'other' && !value) {
                      return 'A website link is required.'
                    }

                    return true
                  }),
          }),
        ],
        preview: {
          select: {
            platform: 'platform',
            url: 'url',
            name: 'name',
            link: 'link',
          },
          prepare({platform, url, name, link}) {
            const platformTitle = socialPlatforms.find(
              (item) => item.value === platform,
            )?.title

            const Icon =
              platformIcons[platform as keyof typeof platformIcons] || FiGlobe

            return {
              title:
                platform === 'other'
                  ? name || 'Other Website'
                  : platformTitle || 'Social Link',
              subtitle: platform === 'other' ? link : url,
              media: Icon,
            }
          },
        },
      }),
    ],
  })
