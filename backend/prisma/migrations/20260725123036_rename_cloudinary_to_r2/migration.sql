/*
  Warnings:

  - You are about to drop the column `cloudinaryId` on the `ProductImage` table. All the data in the column will be lost.
  - You are about to drop the column `heroImagePublicId` on the `SiteSettings` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "ProductImage" DROP COLUMN "cloudinaryId",
ADD COLUMN     "storageKey" TEXT;

-- AlterTable
ALTER TABLE "SiteSettings" DROP COLUMN "heroImagePublicId",
ADD COLUMN     "heroImageKey" TEXT;
