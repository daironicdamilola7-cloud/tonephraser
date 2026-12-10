import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'
import { errorResponse } from '@/lib/api-errors'
import { clientIp, getWaitlistLimiter } from '@/lib/rate-limit'

export const runtime = 'nodejs'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_EMAIL_LENGTH = 254
const UNIQUE_VIOLATION_CODE = '23505'
const UNAVAILABLE_MESSAGE = 'The waitlist is unavailable right now. Try again later.'

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return errorResponse(400, 'invalid_json', 'Request body must be valid JSON.')
  }

  const rawEmail = typeof body === 'object' && body !== null && 'email' in body ? body.email : undefined
  const email = typeof rawEmail === 'string' ? rawEmail.trim().toLowerCase() : ''
  if (email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return errorResponse(400, 'invalid_email', 'Enter a valid email address.')
  }

  try {
    const { success } = await getWaitlistLimiter().limit(clientIp(request))
    if (!success) {
      return errorResponse(429, 'rate_limited', 'Too many sign-ups from this network. Try again later.')
    }
  } catch (error) {
    console.error('[waitlist] rate limiter unavailable', error)
    return errorResponse(503, 'unavailable', UNAVAILABLE_MESSAGE)
  }

  const supabaseUrl = process.env.SUPABASE_URL
  const anonKey = process.env.SUPABASE_ANON_KEY
  if (!supabaseUrl || !anonKey) {
    console.error('[waitlist] Supabase environment variables are not configured')
    return errorResponse(503, 'unavailable', UNAVAILABLE_MESSAGE)
  }

  const supabase = createClient(supabaseUrl, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  // Insert without selecting the row: the anon role can insert but cannot read the waitlist.
  const { error } = await supabase.from('waitlist').insert({ email })
  if (error && error.code !== UNIQUE_VIOLATION_CODE) {
    console.error('[waitlist] insert failed', error.code)
    return errorResponse(502, 'save_failed', 'Could not join the waitlist. Try again.')
  }

  return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
}
