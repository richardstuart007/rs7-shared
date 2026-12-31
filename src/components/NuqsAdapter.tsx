//==============================================================================================
//  1) DESCRIPTION
//    NuqsAdapter — nuqs's own Next.js App Router adapter, re-exported so consuming projects
//    never import nuqs directly. Wrap the root layout's children in it once per project;
//    useTabQueryState requires it.
//
//    Parameters:
//      children — the app content to wrap
//      (any other props are nuqs's own optional adapter props, passed straight through)
//
//  3) CHANGE HISTORY
//    2027-01-01 — new re-export of NuqsAdapter from nuqs/adapters/next/app
//==============================================================================================

export { NuqsAdapter } from 'nuqs/adapters/next/app'
