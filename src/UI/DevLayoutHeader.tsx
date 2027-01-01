'use client'

//==============================================================================================
//  1) DESCRIPTION
//    DevLayoutHeader — dev-only header bar with an Owner link (remembering the originating path
//    for OwnerLayout's Back link) plus optional extra links and a database-location badge
//
//    Parameters:
//      dbLocation — badge text; defaults to process.env.POSTGRES_DATABASE_LOCATION when
//                   omitted (only readable client-side in this package's own next.config.mjs —
//                   pass explicitly from a consuming project)
//      extraLinks — additional header links, rendered after the Owner link
//      containerClass — header bar classes; defaults to DevLayoutHeader_containerClass
//
//  3) CHANGE HISTORY
//    2027-01-02 — added containerClass prop
//==============================================================================================

import { usePathname } from 'next/navigation'
import { SessionStorageKeyPrefixShared, DevLayoutHeader_containerClass } from '../constants'

type ExtraLink = { href: string; label: string }

type Props = {
  dbLocation?: string
  extraLinks?: ExtraLink[]
  containerClass?: string
}

export function DevLayoutHeader({
  dbLocation,
  extraLinks = [],
  containerClass = DevLayoutHeader_containerClass,
}: Props = {}) {
  const pathname = usePathname()

  if (process.env.NEXT_PUBLIC_APPENV_ISDEV !== 'true') return null

  //
  //  dbLocation defaults to the internal env read only when the prop is omitted,
  //  so rs7-shared's own zero-prop usage keeps working unchanged — but a
  //  consuming project can pass its own server-computed value instead, since
  //  most projects' next.config doesn't expose POSTGRES_DATABASE_LOCATION to
  //  the client bundle the way this package's own next.config.mjs does.
  //
  const resolvedDbLocation = dbLocation ?? process.env.POSTGRES_DATABASE_LOCATION

  return (
    <header className={containerClass}>
      <div className='flex items-center gap-4'>
        <a href='/owner' onClick={handleOwnerClick} className='text-gray-600 hover:text-gray-900'>
          Owner
        </a>
        {extraLinks.map(link => (
          <a key={link.href} href={link.href} onClick={handleOwnerClick} className='text-gray-600 hover:text-gray-900'>
            {link.label}
          </a>
        ))}
      </div>
      {resolvedDbLocation && (
        <span className='rounded bg-yellow-200 px-2 py-0.5 text-xs font-bold text-yellow-800 opacity-70'>
          {resolvedDbLocation}
        </span>
      )}
    </header>
  )

  //----------------------------------------------------------------------------------------------
  //  handleOwnerClick — remembers the current path (unless already on /owner) so
  //  OwnerLayout can restore it as the Back target
  //----------------------------------------------------------------------------------------------
  function handleOwnerClick() {
    if (!pathname.startsWith('/owner')) {
      sessionStorage.setItem(SessionStorageKeyPrefixShared + 'ownerFrom', pathname)
    }
  }
}
