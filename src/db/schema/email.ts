import {pgTable,uuid,varchar,timestamp,text} from 'drizzle-orm/pg-core'   

export const email = pgTable('email',{
  id:uuid('id').primaryKey().defaultRandom(),
  sender:varchar('sender'),
  recipient:varchar('recipient').notNull(),
  body:text('body'),
  subject:varchar('subject'),
  source:varchar('source').notNull(),
  sentAt:timestamp('sent_at').defaultNow()
})