export interface PublicUser {
  id: string
  username: string
  email: string
  createdAt: string
}

interface StoredUser extends PublicUser {
  passwordHash: string
}

interface Session {
  token: string
  user: PublicUser
  startedAt: string
}

interface AuthResult {
  ok: boolean
  message?: string
  user?: PublicUser
}

const USERS_KEY = 'twt_lite_users'
const SESSION_KEY = 'twt_lite_session'

function readJson<T>(key: string, fallback: T): T {
  const rawValue = localStorage.getItem(key)
  if (!rawValue) {
    return fallback
  }

  try {
    return JSON.parse(rawValue) as T
  } catch {
    return fallback
  }
}

function saveJson<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

function normalize(value: string): string {
  return value.trim().toLowerCase()
}

function hashToHex(buffer: ArrayBuffer): string {
  return [...new Uint8Array(buffer)]
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(password)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return hashToHex(digest)
}

export async function registerUser(input: {
  username: string
  email: string
  password: string
}): Promise<AuthResult> {
  const users = readJson<StoredUser[]>(USERS_KEY, [])
  const username = input.username.trim()
  const email = normalize(input.email)

  if (!username || !email || !input.password) {
    return { ok: false, message: 'Completa todos los campos.' }
  }

  if (input.password.length < 6) {
    return { ok: false, message: 'La contrasena debe tener al menos 6 caracteres.' }
  }

  const usernameTaken = users.some((user) => normalize(user.username) === normalize(username))
  if (usernameTaken) {
    return { ok: false, message: 'Ese nombre de usuario ya existe.' }
  }

  const emailTaken = users.some((user) => normalize(user.email) === email)
  if (emailTaken) {
    return { ok: false, message: 'Ese correo ya esta registrado.' }
  }

  const passwordHash = await hashPassword(input.password)
  const nextUser: StoredUser = {
    id: crypto.randomUUID(),
    username,
    email,
    passwordHash,
    createdAt: new Date().toISOString(),
  }

  users.push(nextUser)
  saveJson(USERS_KEY, users)

  const publicUser: PublicUser = {
    id: nextUser.id,
    username: nextUser.username,
    email: nextUser.email,
    createdAt: nextUser.createdAt,
  }

  createSession(publicUser)

  return { ok: true, user: publicUser }
}

export async function loginUser(input: {
  email: string
  password: string
}): Promise<AuthResult> {
  const users = readJson<StoredUser[]>(USERS_KEY, [])
  const email = normalize(input.email)

  if (!email || !input.password) {
    return { ok: false, message: 'Debes ingresar correo y contrasena.' }
  }

  const user = users.find((candidate) => normalize(candidate.email) === email)
  if (!user) {
    return { ok: false, message: 'No existe una cuenta con ese correo.' }
  }

  const attemptedHash = await hashPassword(input.password)
  if (attemptedHash !== user.passwordHash) {
    return { ok: false, message: 'Contrasena incorrecta.' }
  }

  const publicUser: PublicUser = {
    id: user.id,
    username: user.username,
    email: user.email,
    createdAt: user.createdAt,
  }

  createSession(publicUser)
  return { ok: true, user: publicUser }
}

function createSession(user: PublicUser): void {
  const session: Session = {
    token: crypto.randomUUID(),
    user,
    startedAt: new Date().toISOString(),
  }

  saveJson(SESSION_KEY, session)
}

export function getSessionUser(): PublicUser | null {
  const session = readJson<Session | null>(SESSION_KEY, null)
  return session?.user ?? null
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY)
}

export function getRegisteredUsersCount(): number {
  return readJson<StoredUser[]>(USERS_KEY, []).length
}
