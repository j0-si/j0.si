/* use this when upgrading to Prisma ORM 8 */
// import "dotenv/config";
// import { definePrismaConfig } from "prisma/config";
// import {
//   defineConfig as definePostgresConfig,
//   postgres18,
//   postgresDriver,
// } from "@prisma/orm-postgres/config";

// export default definePrismaConfig({
//   orm: definePostgresConfig({
//     contract: {
//       path: "src/prisma/contract.prisma",
//       requiredCapabilities: [...postgres18, ...postgresDriver],
//     },
//     output: "src/generated/prisma",
//     db: {
//       connection: process.env["DATABASE_URL"]!,
//     },
//   }),
// });


/* remove after upgrading to Prisma ORM 8 */
import "dotenv/config";
import { defineConfig, env } from "prisma/config"

export default defineConfig({
  schema: "src/prisma/contract.prisma",
  migrations: {
    path: "migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
})