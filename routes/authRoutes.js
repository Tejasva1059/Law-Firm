import express from 'express'
import { body } from 'express-validator'
import { register, login } from '../controllers/authController.js'
import { validate } from '../utils/validate.js'

const router = express.Router()

router.post(
  '/register',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
    body('role').optional().isIn(['admin', 'attorney', 'client']).withMessage('Invalid role')
  ],
  validate,
  register
)

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required')
  ],
  validate,
  login
)

export default router
