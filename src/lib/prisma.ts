import type { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

let prismaInstance: PrismaClient | undefined;

// Check if we're in a build/analysis phase (no actual database needed)
const isBuildPhase =
  !process.env.DATABASE_URL ||
  process.env.NEXT_PHASE === "phase-production-build";

// Check if we're in a server environment (not client/browser)
const isServer = typeof window === "undefined";

function getPrismaClient(): PrismaClient {
  if (prismaInstance) return prismaInstance;

  if (isBuildPhase) {
    // During build, create a minimal stub that satisfies TypeScript
    const stub = new Proxy(
      {},
      {
        get(_target, prop) {
          // Return a no-op function for any property access
          if (prop === "then" || prop === "catch" || prop === "finally") {
            return () => Promise.resolve(undefined);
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
        }
      }
    );
    return stub as unknown as PrismaClient;
  }

  // Server-side: use PrismaClient with PostgreSQL adapter
  if (isServer) {
    // Dynamic import to avoid bundling pg and @prisma/client for client
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { PrismaClient } = require("@prisma/client");
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { PrismaPg } = require("@prisma/adapter-pg");
    const adapter = new PrismaPg({
      connectionString: process.env.DATABASE_URL!,
    });

    prismaInstance =
      globalForPrisma.prisma ??
      new PrismaClient({
        adapter,
        log:
          process.env.NODE_ENV === "development"
            ? ["query", "error", "warn"]
            : ["error"],
      });
  } else {
    // Client-side stub - PrismaClient won't be used in client components anyway
    // but we need to return something that satisfies TypeScript
    prismaInstance =
      globalForPrisma.prisma ??
      new Proxy(
        {},
        {
          get() {
            return () => Promise.resolve(null);
          },
        }
      ) as unknown as PrismaClient;
  }

  if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prismaInstance;
  }

  return prismaInstance!;
}

export const prisma = getPrismaClient();

export default prisma;