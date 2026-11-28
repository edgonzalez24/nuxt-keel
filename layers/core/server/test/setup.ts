if (!process.env.TEST_DATABASE_URL) {
  throw new Error(
    'TEST_DATABASE_URL is not set. ' +
    'Set it to a test-only Postgres database before running tests. ' +
    'Never point it at DATABASE_URL.'
  )
}

// Route PrismaClient to the test database instead of the dev database.
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL
