
import {useEffect, useState} from 'react'
import {useClient, useFormValue} from 'sanity'
import {UserIcon} from '@sanity/icons/User'
import {ROLE_OPTIONS} from '../common/definitions'

interface CollaboratorPreviewProps {
  document: {
    displayed?: {
      name?: string
      image?: {
        asset?: {
          _ref?: string
        }
      }
      roles?: string[]
      affiliations?: Array<{
        affiliation?: {
          _ref?: string
        }
      }>
    }
  }
}

export function CollaboratorPreview(props: any) {
  const client = useClient({apiVersion: '2025-01-01'})
  const document = useFormValue([]) as any

  const [affiliationNames, setAffiliationNames] = useState<string[]>([])

  const affiliations = document?.affiliations || []

  useEffect(() => {
    const ids = affiliations
      .map((entry: any) => entry?.affiliation?._ref)
      .filter(Boolean)

    if (!ids.length) {
      setAffiliationNames([])
      return
    }

    client
      .fetch(
        `*[_id in $ids]{_id, name}`,
        {ids},
      )
      .then((results: Array<{_id: string; name: string}>) => {
        setAffiliationNames(results.map((item) => item.name))
      })
      .catch(() => setAffiliationNames([]))
  }, [client, JSON.stringify(affiliations)])

  const roles = (document?.roles || [])
  .slice(0, 3)
  .map(
    (role) =>
      ROLE_OPTIONS.find((option) => option.value === role)?.title || role,
  )

const subtitle = [
  affiliationNames.join(', '),
  roles.join(', '),
]
  .filter(Boolean)
  .join(' · ')

  return (
    <div style={{padding: '8px 0'}}>
      <strong>{document?.name || 'Unnamed collaborator'}</strong>
      {subtitle && (
        <div style={{fontSize: '12px', color: '#777', marginTop: '4px'}}>
          {subtitle}
        </div>
      )}
    </div>
  )
}
