import { z } from 'zod'
export const EmailCreateDTOSchema = z.object({
  sender: z.string().optional(),
  recipient: z.string().min(5, 'recipient is required'),
  body: z.string().optional(),
  subject: z.string().optional(),
  source: z.string().min(1, 'source is required'),
})
export type EmailCreateDTO = z.infer<typeof EmailCreateDTOSchema>