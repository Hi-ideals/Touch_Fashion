-- Only one role now: every existing account becomes ADMIN.
BEGIN;
CREATE TYPE "AdminRole_new" AS ENUM ('ADMIN');
ALTER TABLE "admin_users" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "admin_users" ALTER COLUMN "role" TYPE "AdminRole_new" USING ('ADMIN'::"AdminRole_new");
ALTER TYPE "AdminRole" RENAME TO "AdminRole_old";
ALTER TYPE "AdminRole_new" RENAME TO "AdminRole";
DROP TYPE "AdminRole_old";
ALTER TABLE "admin_users" ALTER COLUMN "role" SET DEFAULT 'ADMIN';
COMMIT;
