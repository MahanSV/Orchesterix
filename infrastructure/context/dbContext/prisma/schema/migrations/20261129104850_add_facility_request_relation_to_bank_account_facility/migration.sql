/*
  Warnings:

  - Added the required column `facilityRequestId` to the `BankAccountFacility` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "BankAccountFacility" ADD COLUMN     "facilityRequestId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "BankAccountFacility" ADD CONSTRAINT "BankAccountFacility_facilityRequestId_fkey" FOREIGN KEY ("facilityRequestId") REFERENCES "FacilityRequest"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
