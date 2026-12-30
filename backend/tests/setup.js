import "dotenv/config";
import { beforeEach, afterAll } from 'vitest';

// must run BEFORE prisma is imported
process.env.DATABASE_URL = process.env.DATABASE_URL_TEST;
process.env.JWT_SECRET = process.env.JWT_SECRET ?? 'test-secret';

if (!process.env.DATABASE_URL?.includes('ops_monitor_test')) {
  throw new Error('Refusing to run against a non-test database');
}

const { default: prisma } = await import('../src/lib/prisma.js');
const { resetRateLimitersForTests } = await import('../src/app.js');

beforeEach(async () => {
  await resetRateLimitersForTests();
  await prisma.incidentEvent.deleteMany();
  await prisma.incident.deleteMany();
  await prisma.user.deleteMany();
  await prisma.incidentCounter.deleteMany();
});

afterAll(() => prisma.$disconnect());
