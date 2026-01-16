import express from 'express'
import { body } from 'express-validator'
import { authenticate, requireRole } from '../middleware/auth.js'
import { validate } from '../utils/validate.js'
import { listAttorneys, createAttorney, updateAttorney, deleteAttorney } from '../controllers/attorneyController.js'

const router = express.Router()

router.get('/', listAttorneys)

router.post(
  '/',
  authenticate,
  requireRole('admin'),
  [body('name').notEmpty(), body('specialization').isArray().optional()],
  validate,
  createAttorney
)

router.put(
  '/:id',
  authenticate,
  requireRole('admin'),
  [body('name').optional().notEmpty()],
  validate,
  updateAttorney
)

router.delete('/:id', authenticate, requireRole('admin'), deleteAttorney)

export default router
