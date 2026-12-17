import "dotenv/config";
import { definePrismaConfig } from "prisma/config";
import {
  defineConfig as definePostgresConfig,
  postgres18,
  postgresDriver,
} from "@prisma/orm-postgres/config";

export default definePrismaConfig({
  orm: definePostgresConfig({
    contract: {
      path: "src/prisma/contract.prisma",
      requiredCapabilities: [...postgres18, ...postgresDriver],
    },
    output: "src/generated/prisma",
    db: {
      connection: process.env["DATABASE_URL"]!,
    },
  }),
});