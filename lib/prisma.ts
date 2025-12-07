import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
});

// PrismaClient is attached to 'globalThis' object in development to prevent exhausting database connection limit

// not necessary
type prismaClientSingleton = ReturnType<typeof prismaClientSingleton>;

// we will use singleton pattern based connection
const prismaClientSingleton = () => {
    return new PrismaClient({ adapter });
};

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined;
};
// It's purpose is to check globally whether there is an instance of PrismaClient or not.
// 'globalThis' is name given by us, can be anything

const prisma = globalForPrisma.prisma ?? prismaClientSingleton();
// assign to prisma an existing connected instance or run the prismaClientSingleton method to create new one and assign that.

if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
}

export default prisma;
