import 'dotenv/config';
import {PrismaPg} from "@prisma/adapter-pg";
import  {PrismaClient} from "@prisma/client";

const adapter = new PrismaPg({connectionString: process.env.DIRECT_DATABASE_URL})
const prisma: PrismaClient = new PrismaClient({adapter: adapter});

export default prisma;