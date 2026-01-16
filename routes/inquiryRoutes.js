import express from 'express'
import { body } from 'express-validator'
import { createInquiry } from '../controllers/inquiryController.js'
import { validate } from '../utils/validate.js'

const router = express.Router()

router.post(
  '/',
  [body('name').notEmpty(), body('email').isEmail(), body('subject').notEmpty(), body('message').notEmpty()],
  validate,
  createInquiry
)

export default router
