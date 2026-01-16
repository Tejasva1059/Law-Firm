import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import User from '../models/User.js'

const JWT_SECRET = process.env.JWT_SECRET || 'change-me'

function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' })
}

export async function register(req, res) {
  try {
    const { name, email, password, role } = req.body

    const existing = await User.findOne({ email: email.toLowerCase() })
    if (existing) return res.status(409).json({ message: 'User with this email already exists.' })

    const user = new User({
      name,
      email: email.toLowerCase(),
      password,
      role: role || 'client'
    })

    await user.save()

    const token = signToken(user)
    return res.status(201).json({ token, user: user.toSafeObject() })
  } catch (error) {
    console.error('Register error', error)
    return res.status(500).json({ message: 'Unable to register right now.' })
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email: email.toLowerCase() })
    if (!user) return res.status(401).json({ message: 'Invalid credentials.' })

    const isMatch = await user.comparePassword(password)
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials.' })

    const token = signToken(user)
    return res.json({ token, user: user.toSafeObject() })
  } catch (error) {
    console.error('Login error', error)
    return res.status(500).json({ message: 'Unable to login right now.' })
  }
}
