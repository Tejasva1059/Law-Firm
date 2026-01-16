import express from 'express'
import { body } from 'express-validator'
import { authenticate, requireRole } from '../middleware/auth.js'
import { validate } from '../utils/validate.js'
import { listPosts, createPost, updatePost, deletePost } from '../controllers/postController.js'

const router = express.Router()

router.get('/', listPosts)

router.post(
  '/',
  authenticate,
  requireRole('admin'),
  [body('title').notEmpty(), body('content').notEmpty()],
  validate,
  createPost
)

router.put(
  '/:id',
  authenticate,
  requireRole('admin'),
  [body('title').optional().notEmpty(), body('content').optional().notEmpty()],
  validate,
  updatePost
)

router.delete('/:id', authenticate, requireRole('admin'), deletePost)

export default router
