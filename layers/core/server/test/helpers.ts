import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import type { ServiceContext } from '../types/context'

// Tables listed leaf-first so CASCADE handles FKs; extend here as models are added.
export async function clearDatabase(db: PrismaClient): Promise<void> {
  await db.$executeRaw`TRUNCATE TABLE "User" RESTART IDENTITY CASCADE`
}

let testDb: PrismaClient | undefined

function getTestDb(): PrismaClient {
  if (!testDb) {
    const connectionString = process.env.TEST_DATABASE_URL
    const adapter = new PrismaPg({ connectionString })
    testDb = new PrismaClient({ adapter })
  }
  return testDb
}

export function createTestContext(
  overrides?: Partial<ServiceContext>,
): ServiceContext {
  return {
    user: null,
    db: getTestDb(),
    logger: {
      info: () => {},
      warn: () => {},
      error: () => {},
      child: () => ({
        info: () => {},
        warn: () => {},
        error: () => {},
        child: () => ({} as ServiceContext['logger']),
      }),
    },
    ...overrides,
  }
}
