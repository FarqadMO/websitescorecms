import { cookies } from 'next/headers'

export async function getLocale(): Promise<'en' | 'ar'> {
  const cookieStore = await cookies()
  const locale = cookieStore.get('PAYLOAD_LOCALE')?.value
  if (locale === 'ar') return 'ar'
  return 'en'
}
