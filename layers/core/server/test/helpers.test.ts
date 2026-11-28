import { describe, it, expect, beforeEach } from 'vitest'
import type { PrismaClient } from '@prisma/client'
import { clearDatabase, createTestContext } from './helpers'

const { db } = createTestContext() as { db: PrismaClient }

describe('clearDatabase', () => {
  it('removes all User rows', async () => {
    await db.user.create({
      data: { email: 'test@example.com' },
    })

    await clearDatabase(db)

    const count = await db.user.count()
    expect(count).toBe(0)
  })
})

describe('createTestContext', () => {
  beforeEach(() => clearDatabase(db))

  it('returns a ServiceContext with user null by default', () => {
    const ctx = createTestContext()
    expect(ctx.user).toBeNull()
  })

  it('accepts user override', () => {
    const ctx = createTestContext({ user: { id: '1', role: 'admin' } })
    expect(ctx.user?.role).toBe('admin')
  })

  it('provides a real PrismaClient connected to TEST_DATABASE_URL', async () => {
    const ctx = createTestContext()
    const count = await ctx.db.user.count()
    expect(typeof count).toBe('number')
  })
})
