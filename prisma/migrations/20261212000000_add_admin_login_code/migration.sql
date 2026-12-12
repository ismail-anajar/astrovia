-- CreateTable
CREATE TABLE "AdminLoginCode" (
    "id" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "codeHash" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AdminLoginCode_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AdminLoginCode_tokenHash_key" ON "AdminLoginCode"("tokenHash");

-- CreateIndex
CREATE INDEX "AdminLoginCode_userId_createdAt_idx" ON "AdminLoginCode"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "AdminLoginCode_expiresAt_idx" ON "AdminLoginCode"("expiresAt");

-- AddForeignKey
ALTER TABLE "AdminLoginCode" ADD CONSTRAINT "AdminLoginCode_userId_fkey" FOREIGN KEY ("userId") REFERENCES "AdminUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;
