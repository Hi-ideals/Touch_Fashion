-- CreateEnum
CREATE TYPE "GalleryType" AS ENUM ('PHOTO', 'VIDEO');

-- CreateTable
CREATE TABLE "gallery_items" (
    "id" SERIAL NOT NULL,
    "type" "GalleryType" NOT NULL DEFAULT 'PHOTO',
    "image" TEXT,
    "videoUrl" TEXT,
    "title" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "gallery_items_pkey" PRIMARY KEY ("id")
);
