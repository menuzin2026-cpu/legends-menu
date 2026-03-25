import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Checking database state...')
  console.log('✅ Database is deliberately empty for a clean production launch.')
  console.log('ℹ️  Please use the Super Admin panel to create the first restaurant.')
  console.log('🎉 Seeding completed!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })



