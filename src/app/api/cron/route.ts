import { revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'

// Called every 15 minutes by the Hostinger cron job. It drops the cached news
// feed so the next page view fetches fresh articles from Currents.
export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  const key = new URL(request.url).searchParams.get('key')

  if (!secret || key !== secret) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  revalidateTag('noticias')
  return NextResponse.json({ ok: true, at: new Date().toISOString() })
}
