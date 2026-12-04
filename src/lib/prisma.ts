import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

let prismaInstance: PrismaClient | undefined;

// Check if we're in a build/analysis phase (no actual database needed)
const isBuildPhase = !process.env.DATABASE_URL || process.env.NEXT_PHASE === "phase-production-build";

function getPrismaClient(): PrismaClient {
  if (prismaInstance) return prismaInstance;

  if (isBuildPhase) {
    // During build, create a minimal stub that satisfies TypeScript
    // without actually connecting to a database
    const stub = new Proxy(
      {},
      {
        get(_target, prop) {
          // Return a no-op function for any property access
          if (prop === "then" || prop === "catch" || prop === "finally") {
            return undefined;
          }
          // Return a mock model for known Prisma models
          const models = [
            "user",
            "account",
            "session",
            "verificationToken",
            "passwordResetToken",
            "service",
            "bookingSlot",
            "booking",
            "payment",
            "siteSettings",
            "policy",
            "webhookEvent",
          ];

          if (models.includes(prop as string)) {
            return new Proxy(
              {},
              {
                get(_modelTarget, modelProp) {
                  // Mock common Prisma methods
                  const methods = {
                    findMany: () => Promise.resolve([]),
                    findUnique: () => Promise.resolve(null),
                    findFirst: () => Promise.resolve(null),
                    count: () => Promise.resolve(0),
                    create: () => Promise.resolve({}),
                    update: () => Promise.resolve({}),
                    delete: () => Promise.resolve({}),
                    upsert: () => Promise.resolve({}),
                    aggregate: () => Promise.resolve({}),
                    groupBy: () => Promise.resolve([]),
                  };

                  if (modelProp in methods) {
                    return methods[modelProp as keyof typeof methods];
                  }

                  // For any other property, return a function that resolves to empty
                  return () => Promise.resolve(null);
                },
              }
            );
          }

          return () => Promise.resolve(null);
        },
      }
    ) as unknown as PrismaClient;
    return stub;
  }

  // Production: use the existing PrismaClient instance with PostgreSQL adapter
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

  prismaInstance =
    globalForPrisma.prisma ??
    new PrismaClient({
      adapter,
      log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
    });

  if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prismaInstance;
  }

  return prismaInstance;
}

export const prisma = getPrismaClient();

export default prisma;