import nodemailer from 'nodemailer'
export const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT|| '1025'),
})
export const DEFAULT_SENDER_EMAIL= process.env.DEFAULT_SENDER_EMAIL|| 'abxiko5107@gmail.com'


export const verifyTransport = async (): Promise<boolean> => {
  try {
    await transport.verify()
    console.log('SMTP connection verified successfully')
    return true
  } catch (error) {
    console.error('SMTP connection failed:', error)
    return false
  }
}

