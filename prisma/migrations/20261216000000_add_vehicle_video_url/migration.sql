-- Optional video link shown as a "Watch video" button on vehicle images.
ALTER TABLE "vehicles" ADD COLUMN IF NOT EXISTS "videoUrl" TEXT;
