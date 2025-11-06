import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create categories
  const categories = [
    { name: 'Plomería', description: 'Servicios de instalación y reparación de plomería', icon: '🔧' },
    { name: 'Electricidad', description: 'Servicios eléctricos y de iluminación', icon: '⚡' },
    { name: 'Carpintería', description: 'Trabajos en madera y muebles', icon: '🪚' },
    { name: 'Pintura', description: 'Servicios de pintura interior y exterior', icon: '🎨' },
    { name: 'Limpieza', description: 'Limpieza profunda y mantenimiento', icon: '🧹' }
  ];

  console.log('Creating categories...');
  for (const category of categories) {
    await prisma.category.upsert({
      where: { name: category.name },
      update: {},
      create: category
    });
  }

  // Create municipalities (Zona Metropolitana de Guadalajara)
  const municipalities = [
    'Guadalajara',
    'Zapopan',
    'Tlaquepaque',
    'Tonalá',
    'Tlajomulco de Zúñiga',
    'El Salto',
    'Juanacatlán',
    'Ixtlahuacán de los Membrillos'
  ];

  console.log('Creating municipalities...');
  for (const name of municipalities) {
    await prisma.municipality.upsert({
      where: { name },
      update: {},
      create: { name, state: 'Jalisco' }
    });
  }

  // Create admin user
  const adminPassword = await bcrypt.hash('Admin123!', 12);
  console.log('Creating admin user...');
  await prisma.user.upsert({
    where: { email: 'admin@reparaya.com' },
    update: {},
    create: {
      email: 'admin@reparaya.com',
      passwordHash: adminPassword,
      name: 'Administrator',
      phone: '3312345678',
      role: 'ADMIN',
      emailVerified: true
    }
  });

  // Create sample client
  const clientPassword = await bcrypt.hash('Client123!', 12);
  console.log('Creating sample client...');
  await prisma.user.upsert({
    where: { email: 'client@example.com' },
    update: {},
    create: {
      email: 'client@example.com',
      passwordHash: clientPassword,
      name: 'Juan Pérez',
      phone: '3311111111',
      role: 'CLIENT',
      emailVerified: true
    }
  });

  // Create sample contractor
  const contractorPassword = await bcrypt.hash('Contractor123!', 12);
  console.log('Creating sample contractor...');
  const contractor = await prisma.user.upsert({
    where: { email: 'contractor@example.com' },
    update: {},
    create: {
      email: 'contractor@example.com',
      passwordHash: contractorPassword,
      name: 'Carlos Martínez',
      phone: '3322222222',
      role: 'CONTRACTOR',
      emailVerified: true
    }
  });

  // Create contractor profile
  console.log('Creating contractor profile...');
  const guadalajara = await prisma.municipality.findUnique({
    where: { name: 'Guadalajara' }
  });

  await prisma.contractorProfile.upsert({
    where: { userId: contractor.id },
    update: {},
    create: {
      userId: contractor.id,
      about: 'Plomero profesional con 10 años de experiencia en la ZMG.',
      ratingAvg: 4.8,
      acceptsOutside: true,
      outsideMarkupPercent: 10,
      coverage: {
        connect: [{ id: guadalajara.id }]
      }
    }
  });

  console.log('✅ Database seeded successfully!');
  console.log('');
  console.log('📝 Test accounts:');
  console.log('  Admin: admin@reparaya.com / Admin123!');
  console.log('  Client: client@example.com / Client123!');
  console.log('  Contractor: contractor@example.com / Contractor123!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
