
import { Request, Response, NextFunction } from 'express'
import * as emailService from '../lib/index.ts'
import { EmailCreateDTOSchema } from '../zod/schemas.ts'
const sendEmail = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsedBody = EmailCreateDTOSchema.safeParse(req.body)
    if (!parsedBody.success) {
      return res.status(400).json({ error: parsedBody.error.issues.map(issue => issue.message) })
    }
    const email = await emailService.sendEmail(parsedBody.data)
    res.status(201).json({
      status:'success',
      data:email
    })
  } catch (err) {
    console.error('Error:', err);
    next(err)
  }
}
export default sendEmail


