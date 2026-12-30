import {useEffect, useState} from 'react'
import {useClient, useFormValue} from 'sanity'

import {ROLE_OPTIONS} from '../common/definitions'

export function CollaboratorPreview() {
  const client = useClient({apiVersion: '2025-01-01'})
  const document = useFormValue([]) as any

  const [affiliationNames, setAffiliationNames] = useState<string[]>([])

  // a string only changes when the referenced IDs change
  const affiliationIds: string = (document?.affiliations || [])
    .map((entry: any) => entry?.affiliation?._ref)
    .filter(Boolean)
    .join(',')

  useEffect(() => {
    if (!affiliationIds) return

    let cancelled = false
    const ids = affiliationIds.split(',')

    client
      .fetch(`*[_id in $ids]{_id, name}`, {ids})
      .then((results: Array<{_id: string; name: string}>) => {
        if (cancelled) return
        // keep the order used in the document
        setAffiliationNames(
          ids.flatMap(
            (id) => results.find((item) => item._id === id)?.name ?? [],
          ),
        )
      })
      .catch(() => {
        if (!cancelled) setAffiliationNames([])
      })

    // ignore responses that arrive after the IDs have changed
    return () => {
      cancelled = true
    }
  }, [client, affiliationIds])

  const roles = (document?.roles || [])
    .slice(0, 3)
    .map(
      (role: string) =>
        ROLE_OPTIONS.find((option) => option.value === role)?.title || role,
    )

  const subtitle = [
    affiliationIds ? affiliationNames.join(', ') : '',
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
