import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { skinStories, type SkinStoryAnswers } from '@/lib/db/schema'

export const runtime = 'nodejs'

function isAnswerRecord(value: unknown): value is SkinStoryAnswers {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  const answers = value as Record<string, unknown>
  const entries = Object.entries(answers)
  if (entries.length < 20 || entries.length > 64 || JSON.stringify(value).length > 16000) return false

  const allowedKey = /^(?:[0-9]|1[0-9])(?:-(?:other|followup))?$/
  if (!entries.every(([key, answer]) => {
    if (!allowedKey.test(key)) return false
    if (typeof answer === 'string') return answer.length <= 1000
    return Array.isArray(answer) && answer.length <= 32 && answer.every((item) => typeof item === 'string' && item.length <= 300)
  })) return false

  return Array.from({ length: 20 }, (_, index) => answers[String(index)]).every((answer) => {
    if (typeof answer === 'string') return answer.trim().length > 0 && answer.length <= 300
    return Array.isArray(answer) && answer.length > 0 && answer.every((item) => typeof item === 'string' && item.trim().length > 0)
  })
}

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) {
    return NextResponse.json({ error: 'Please send the form as JSON.' }, { status: 415 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'The submitted form could not be read.' }, { status: 400 })
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Please check your details and try again.' }, { status: 400 })
  }

  const payload = body as Record<string, unknown>
  const contact = payload.contact
  if (!contact || typeof contact !== 'object' || Array.isArray(contact)) {
    return NextResponse.json({ error: 'Please provide your name, phone number, and email address.' }, { status: 400 })
  }

  const details = contact as Record<string, unknown>
  const fullName = typeof details.fullName === 'string' ? details.fullName.trim() : ''
  const phone = typeof details.phone === 'string' ? details.phone.trim() : ''
  const email = typeof details.email === 'string' ? details.email.trim() : ''
  const phoneDigits = phone.replace(/\D/g, '')

  if (fullName.length < 2 || fullName.length > 120) {
    return NextResponse.json({ error: 'Please enter a name between 2 and 120 characters.' }, { status: 400 })
  }
  if (phone.length > 30 || phoneDigits.length < 7 || !/^[+0-9().\s-]+$/.test(phone)) {
    return NextResponse.json({ error: 'Please enter a valid phone number.' }, { status: 400 })
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }
  if (!isAnswerRecord(payload.answers)) {
    return NextResponse.json({ error: 'Please complete the questionnaire before submitting.' }, { status: 400 })
  }

  try {
    await db.insert(skinStories).values({
      fullName,
      phone,
      email,
      answers: payload.answers,
      sharePublicStory: payload.sharePublicStory === true,
    })
    return NextResponse.json({ saved: true }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'We couldn’t save your story just now. Please try again.' }, { status: 500 })
  }
}
