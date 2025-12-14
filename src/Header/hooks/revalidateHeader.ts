import type { GlobalAfterChangeHook } from 'payload'

export const revalidateHeader: GlobalAfterChangeHook = ({ doc, req: { payload, context } }) => {
  if (!context.disableRevalidate) {
    payload.logger.info(`Revalidating header`)

    // Dynamically import revalidateTag to avoid bundling issues in client-side Admin UI
    try {
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const { revalidateTag } = require('next/cache')
        revalidateTag('global_header')
    } catch (e) {
        // May fail in browser environment, which is expected and fine
    }
  }

  return doc
}
