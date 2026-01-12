import {PrismaClient} from "@prisma/client"

const globalForPrisma = global
const prisma = new PrismaClient();

if(process.env.NODE_EMV !== "production") globalForPrisma.prisma = prisma;

export const db = prisma;
