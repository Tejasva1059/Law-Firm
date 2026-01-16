import express from 'express'
import { body } from 'express-validator'
import { authenticate, requireRole } from '../middleware/auth.js'
import { validate } from '../utils/validate.js'
import { listEvents, createEvent, updateEvent, deleteEvent } from '../controllers/eventController.js'

const router = express.Router()

router.get('/', listEvents)

router.post(
  '/',
  authenticate,
  requireRole('admin'),
  [body('title').notEmpty(), body('date').notEmpty(), body('location').notEmpty()],
  validate,
  createEvent
)

router.put(
  '/:id',
  authenticate,
  requireRole('admin'),
  [body('title').optional().notEmpty(), body('date').optional(), body('location').optional().notEmpty()],
  validate,
  updateEvent
)

router.delete('/:id', authenticate, requireRole('admin'), deleteEvent)

export default router
