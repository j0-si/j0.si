/* use this when upgrading to Prisma ORM 8 */
// import "dotenv/config";
// import postgres from "@prisma/orm-postgres/runtime"; 
// import { contractFromJson } from "@prisma/orm-postgres/static"; 
// import type { Contract } from "@/generated/prisma/contract.d.js"; 
// import contractJson from "@/generated/prisma/contract.json" with { type: "json" }; 

// const connectionString = process.env.DATABASE_URL!;

// export const contract = contractFromJson<Contract>(contractJson); 

// export const db = postgres({ url: connectionString, contract }); 


/* remove after upgrading to Prisma ORM 8 */
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

export { prisma };