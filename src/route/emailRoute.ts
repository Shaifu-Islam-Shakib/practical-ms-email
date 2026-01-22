import express from 'express'
import * as emailController from '../controller/index.ts'
const router = express.Router()

router.route('/send')
  .post(emailController.sendEmail)

export default router;