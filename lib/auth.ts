import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import type { User } from "@prisma/client"

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret"
const TOKEN_EXPIRES_IN = "1d"

export function hashPassword(password: string) {
  return bcrypt.hash(password, 10)
}

export function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash)
}

export function signUserToken(user: Pick<User, "id" | "email" | "name">) {
  return jwt.sign({ sub: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: TOKEN_EXPIRES_IN })
}

export function verifyUserToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET) as { sub: number; email: string; name: string }
  } catch (err) {
    return null
  }
}
