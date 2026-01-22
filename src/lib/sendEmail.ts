import db from '../db/index.ts'
import { transport } from '../config.ts'
import { schema } from '../db/schema/index.ts'
import { InternalServerError } from '../utils/error.ts'
import { DEFAULT_SENDER_EMAIL } from '../config.ts'
import { verifyTransport } from '../config.ts'
import { EmailCreateDTO } from '../zod/schemas.ts'
const sendEmail = async (data: EmailCreateDTO) => {
  const { sender, recipient, body, subject, source } = data
  if (!recipient || !body || !subject || !source) {
    throw new Error('error in input');
  }

  const from = sender || DEFAULT_SENDER_EMAIL
  const emailOption = {
    from,
    to: recipient,
    subject,
    text: body
  }
  //verify connection
  const isConnected = verifyTransport()
  // send mail
  const { rejected } = await transport.sendMail(emailOption)
  if (rejected.length) {
    throw new InternalServerError()
  }

  // create email 
  const [email] = await db.insert(schema.email).values({
    sender,
    recipient,
    body,
    subject,
    source
  }).returning()
 // console.log('email: ', email);
  return email
}
export default sendEmail;


