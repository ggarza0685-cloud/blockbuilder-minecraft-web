import { createClient } from '@blinkdotnew/sdk'

export const blink = createClient({
  projectId: import.meta.env.VITE_BLINK_PROJECT_ID || 'blockbuild-minecraft-web-p48xqt82',
  publishableKey: import.meta.env.VITE_BLINK_PUBLISHABLE_KEY || 'blnk_pk_QW8LLmUNrxxnkEjUmfzS6pLzG9J3NZX0',
  authRequired: false,
  auth: { mode: 'managed' },
})
