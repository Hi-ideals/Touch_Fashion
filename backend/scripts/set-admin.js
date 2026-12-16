/**
 * Manage admin logins from the command line (the panel has no screen for this).
 *
 *   node scripts/set-admin.js                    list the accounts
 *   node scripts/set-admin.js <email>            create the account, or reset its password
 *   node scripts/set-admin.js <email> --disable  stop an account signing in
 *
 * The password is typed at a hidden prompt (or read from ADMIN_PASSWORD).
 * Only the admin accounts are touched; unlike the seed, content is left alone.
 */
require("dotenv").config({ quiet: true });
const readline = require("readline");
const bcrypt = require("bcryptjs");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

function askHidden(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    process.stdout.write(question);
    rl._writeToOutput = () => {}; // do not echo what is typed
    rl.question("", (answer) => {
      rl.close();
      process.stdout.write("\n");
      resolve(answer);
    });
  });
}

async function readPassword() {
  if (process.env.ADMIN_PASSWORD) return process.env.ADMIN_PASSWORD;
  const first = await askHidden("New password (at least 8 characters): ");
  const second = await askHidden("Type it again: ");
  if (first !== second) throw new Error("The two passwords do not match.");
  return first;
}

async function list() {
  const users = await prisma.adminUser.findMany({ orderBy: { id: "asc" } });
  for (const u of users) console.log(`${u.isActive ? "active  " : "disabled"}  ${u.email}  (${u.name})`);
  if (!users.length) console.log("No admin accounts yet.");
}

async function disable(email) {
  const user = await prisma.adminUser.findUnique({ where: { email } });
  if (!user) throw new Error(`No account with the email ${email}`);
  const others = await prisma.adminUser.count({ where: { isActive: true, id: { not: user.id } } });
  if (!others) throw new Error("That is the only active account, so it was left as it is.");
  await prisma.adminUser.update({ where: { email }, data: { isActive: false } });
  console.log(`Disabled ${email}`);
}

async function save(email) {
  if (!email.includes("@")) throw new Error(`Not an email address: ${email}`);
  const password = await readPassword();
  if (password.length < 8) throw new Error("The password needs at least 8 characters.");
  const passwordHash = await bcrypt.hash(password, 10);

  const existing = await prisma.adminUser.findUnique({ where: { email } });
  await prisma.adminUser.upsert({
    where: { email },
    update: { passwordHash, isActive: true },
    create: { name: "Admin", email, passwordHash, role: "ADMIN" },
  });
  console.log(existing ? `Password updated for ${email}` : `Created admin ${email}`);
}

async function main() {
  const [email, flag] = process.argv.slice(2);
  if (!email) return list();
  if (flag === "--disable") return disable(email);
  if (flag) throw new Error(`Unknown option ${flag}`);
  return save(email);
}

main()
  .catch((err) => {
    console.error(err.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
