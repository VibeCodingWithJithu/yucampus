// Run with: pnpm db:demo  (live server: docker compose run --rm tools pnpm db:demo)
// To choose the password instead of a random one: pnpm db:demo "Your-Password"
// Creates or refreshes the demo college at demo.<rootDomain> (decided 2026-11-17): the sample college's layout with
// dummy people, for sales demos. Every run sets a new password for all demo users (random unless given) and prints
// it, so a password given to a prospect stops working after the next run. Uses DATABASE_MIGRATE_URL (the owner role), like db:rules.
import { randomInt } from 'node:crypto';
import { PrismaPg } from '@prisma/adapter-pg';
import { hashPassword } from '../src/auth/passwords.js';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { SAMPLE_USERS, seedRules, seedSampleCollege } from '../src/prisma/seed-data.js';

const SUBDOMAIN = 'demo';
const EMAIL_DOMAIN = 'demo-college.example';

const connectionString = process.env.DATABASE_MIGRATE_URL;
if (!connectionString) throw new Error('DATABASE_MIGRATE_URL is not set.');
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

// Random unless one is given. Easy to read aloud on a call: no 0/O or 1/l.
const LETTERS = 'abcdefghjkmnpqrstuvwxyz23456789';
const chosen = process.argv[2]?.trim();
if (chosen !== undefined && chosen.length < 8) throw new Error('The demo password needs at least 8 characters.');
const password = chosen || `Demo-${Array.from({ length: 10 }, () => LETTERS[randomInt(LETTERS.length)]).join('')}`;

try {
  const rules = await seedRules(prisma, { demo: false });
  await seedSampleCollege(prisma, rules, {
    subdomain: SUBDOMAIN,
    name: 'YuCampus Demo College of Engineering',
    emailDomain: EMAIL_DOMAIN,
    passwordHash: await hashPassword(password),
    setPasswords: true,
  });
  const root = process.env.ROOT_DOMAIN;
  console.log(`Demo college ready${root ? ` at https://${SUBDOMAIN}.${root}` : ` (subdomain "${SUBDOMAIN}")`}`);
  console.log(`Password for every demo user: ${password}`);
  console.log('Users:');
  for (const user of SAMPLE_USERS) {
    console.log(`  ${user.email.replace('@sample-college.example', `@${EMAIL_DOMAIN}`).padEnd(36)} ${user.name.replace('Sample ', '')}`);
  }
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
