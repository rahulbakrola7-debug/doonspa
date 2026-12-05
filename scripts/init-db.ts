import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const DATABASE_URL = process.env.DATABASE_URL!

const adapter = new PrismaPg({ connectionString: DATABASE_URL })
const prisma = new PrismaClient({ adapter })

async function main() {
  // Test connection
  const result = await prisma.$queryRaw`SELECT 1 as test`
  console.log('Connection test:', result)

  // Create tables using raw SQL based on schema
  await prisma.$executeRawUnsafe(`
    CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

    CREATE TABLE "User" (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      name TEXT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'CUSTOMER',
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL
    );

    CREATE TABLE "Account" (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      "userId" UUID UNIQUE NOT NULL,
      type TEXT NOT NULL,
      provider TEXT NOT NULL,
      "providerAccountId" TEXT NOT NULL,
      refresh_token TEXT,
      access_token TEXT,
      expires_at INTEGER,
      token_type TEXT,
      scope TEXT,
      password TEXT,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL,
      FOREIGN KEY ("userId") REFERENCES "User"(id)
    );

    CREATE TABLE "Session" (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      "sessionToken" TEXT UNIQUE NOT NULL,
      "userId" UUID NOT NULL,
      expires TIMESTAMP(3) NOT NULL,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL,
      FOREIGN KEY ("userId") REFERENCES "User"(id)
    );

    CREATE TABLE "VerificationToken" (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      identifier TEXT NOT NULL,
      token TEXT NOT NULL,
      expires TIMESTAMP(3) NOT NULL,
      UNIQUE (identifier, token)
    );

    CREATE TABLE "PasswordResetToken" (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      email TEXT NOT NULL,
      token TEXT NOT NULL,
      expires TIMESTAMP(3) NOT NULL,
      UNIQUE (email, token)
    );

    CREATE TABLE "Service" (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      name TEXT NOT NULL,
      description TEXT,
      price INTEGER NOT NULL,
      duration INTEGER NOT NULL,
      "imageUrl" TEXT,
      "isActive" BOOLEAN NOT NULL DEFAULT true,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL
    );

    CREATE TABLE "BookingSlot" (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      "serviceId" UUID NOT NULL,
      date TIMESTAMP(3) NOT NULL,
      "startTime" TEXT NOT NULL,
      "endTime" TEXT NOT NULL,
      "isBooked" BOOLEAN NOT NULL DEFAULT false,
      "bookedBy" TEXT,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY ("serviceId") REFERENCES "Service"(id)
    );

    CREATE TABLE "Booking" (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      "userId" UUID NOT NULL,
      "serviceId" UUID NOT NULL,
      "bookingSlotId" UUID,
      "fullName" TEXT NOT NULL,
      email TEXT NOT NULL,
      "mobileNumber" TEXT NOT NULL,
      "ageOrDob" TEXT NOT NULL,
      "appointmentDate" TIMESTAMP(3) NOT NULL,
      "appointmentTime" TEXT NOT NULL,
      "bookingAmount" INTEGER NOT NULL,
      "bookingId" TEXT UNIQUE NOT NULL,
      status TEXT NOT NULL DEFAULT 'Pending Payment',
      "paymentStatus" TEXT NOT NULL DEFAULT 'Pending',
      "paymentId" TEXT,
      "orderId" TEXT,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL,
      FOREIGN KEY ("userId") REFERENCES "User"(id),
      FOREIGN KEY ("serviceId") REFERENCES "Service"(id),
      FOREIGN KEY ("bookingSlotId") REFERENCES "BookingSlot"(id)
    );

    CREATE TABLE "Payment" (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      "bookingId" UUID UNIQUE NOT NULL,
      "userId" UUID NOT NULL,
      "orderId" TEXT UNIQUE NOT NULL,
      "paymentId" TEXT UNIQUE NOT NULL,
      "razorpayOrderId" TEXT NOT NULL,
      "razorpayPaymentId" TEXT UNIQUE NOT NULL,
      amount INTEGER NOT NULL,
      currency TEXT NOT NULL DEFAULT 'INR',
      status TEXT NOT NULL DEFAULT 'Pending',
      "paymentStatus" TEXT NOT NULL DEFAULT 'Pending',
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL,
      FOREIGN KEY ("userId") REFERENCES "User"(id),
      FOREIGN KEY ("bookingId") REFERENCES "Booking"(id) ON DELETE CASCADE
    );

    CREATE TABLE "SiteSettings" (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      "bookingAmount" INTEGER NOT NULL,
      "contactEmail" TEXT NOT NULL,
      "contactPhone" TEXT NOT NULL,
      "businessAddress" TEXT NOT NULL,
      "businessHours" TEXT NOT NULL,
      "blockedDates" TEXT[],
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL
    );

    CREATE TABLE "Policy" (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      type TEXT NOT NULL,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      "isActive" BOOLEAN NOT NULL DEFAULT true,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt" TIMESTAMP(3) NOT NULL
    );

    CREATE TABLE "WebhookEvent" (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      "eventType" TEXT NOT NULL,
      payload TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'processed',
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `)

  console.log('Tables created successfully')
  await prisma.$disconnect()
}

main().catch(console.error)