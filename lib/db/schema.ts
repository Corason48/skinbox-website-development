import { boolean, jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

export type SkinStoryAnswers = Record<string, string | string[]>

export const skinStories = pgTable('skin_stories', {
  id: uuid('id').defaultRandom().primaryKey(),
  fullName: text('full_name').notNull(),
  phone: text('phone').notNull(),
  email: text('email').notNull(),
  answers: jsonb('answers').$type<SkinStoryAnswers>().notNull(),
  sharePublicStory: boolean('share_public_story').default(false).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
})
