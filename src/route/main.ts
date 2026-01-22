import express from 'express'
import emailRoutes from './emailRoute.ts'
const router = express.Router()
router.use('/emails', emailRoutes)

export default router