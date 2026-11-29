-- CreateEnum
CREATE TYPE "facilityRequestStatus" AS ENUM ('WAITING_FOR_SUPPORT', 'WAITING_FOR_MANAGER', 'REJECTED_BY_SUPPORT', 'REJECTED_BY_MANAGER', 'ACCEPTED');

-- CreateTable
CREATE TABLE "FacilityRequest" (
    "id" TEXT NOT NULL,
    "status" "facilityRequestStatus" NOT NULL DEFAULT 'WAITING_FOR_SUPPORT',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "staffAnswer" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" TEXT NOT NULL,
    "staffId" TEXT
);

-- CreateIndex
CREATE UNIQUE INDEX "FacilityRequest_id_key" ON "FacilityRequest"("id");

-- CreateIndex
CREATE UNIQUE INDEX "FacilityRequest_staffId_key" ON "FacilityRequest"("staffId");

-- AddForeignKey
ALTER TABLE "FacilityRequest" ADD CONSTRAINT "FacilityRequest_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FacilityRequest" ADD CONSTRAINT "FacilityRequest_staffId_fkey" FOREIGN KEY ("staffId") REFERENCES "Staff"("id") ON DELETE SET NULL ON UPDATE CASCADE;
