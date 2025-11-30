import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seed...');

  // Create users
  const hashedPassword = await bcrypt.hash('password123', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@miracle.com' },
    update: {},
    create: {
      email: 'admin@miracle.com',
      name: 'Admin',
      password: hashedPassword,
      phone: '+234-800-000-0001',
      role: 'ADMIN',
    },
  });

  const user1 = await prisma.user.upsert({
    where: { email: 'john@miracle.com' },
    update: {},
    create: {
      email: 'john@miracle.com',
      name: 'John Doe',
      password: hashedPassword,
      phone: '+234-800-000-0002',
      role: 'USER',
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'jane@miracle.com' },
    update: {},
    create: {
      email: 'jane@miracle.com',
      name: 'Jane Smith',
      password: hashedPassword,
      phone: '+234-800-000-0003',
      role: 'USER',
    },
  });

  console.log('✅ Users created');

  // Create announcement categories
  const announcementCategories = [
    { name: 'Community Events', description: 'Events and gatherings in the community', displayOrder: 1 },
    { name: 'Government Updates', description: 'Official government announcements', displayOrder: 2 },
    { name: 'Public Health', description: 'Health-related information and updates', displayOrder: 3 },
    { name: 'Education', description: 'Educational announcements and opportunities', displayOrder: 4 },
    { name: 'Development Projects', description: 'Community development initiatives', displayOrder: 5 },
    { name: 'General News', description: 'General community news and information', displayOrder: 6 },
  ];

  for (const category of announcementCategories) {
    await prisma.announcementCategory.upsert({
      where: { name: category.name },
      update: {},
      create: category,
    });
  }

  console.log('✅ Announcement categories created');

  // Create announcements
  const eventsCategory = await prisma.announcementCategory.findFirst({
    where: { name: 'Community Events' },
  });

  const healthCategory = await prisma.announcementCategory.findFirst({
    where: { name: 'Public Health' },
  });

  if (eventsCategory) {
    await prisma.announcement.create({
      data: {
        title: 'Community Town Hall Meeting',
        content: 'Join us for our quarterly town hall meeting to discuss community development projects, upcoming events, and address any concerns. All members are welcome to attend and participate in the discussions. Refreshments will be provided.',
        categoryId: eventsCategory.id,
        authorId: admin.id,
        priority: 'HIGH',
        status: 'PUBLISHED',
        publishedAt: new Date(),
        pinned: true,
      },
    });

    await prisma.announcement.create({
      data: {
        title: 'Annual Community Festival',
        content: 'Save the date! Our annual community festival is coming up next month. Featuring local food, music, arts and crafts, and fun activities for the whole family. Volunteers needed!',
        categoryId: eventsCategory.id,
        authorId: admin.id,
        priority: 'MEDIUM',
        status: 'PUBLISHED',
        publishedAt: new Date(),
      },
    });
  }

  if (healthCategory) {
    await prisma.announcement.create({
      data: {
        title: 'Free Health Screening Program',
        content: 'The community health center is offering free health screenings next week. Services include blood pressure checks, diabetes screening, and general health consultations. No appointment necessary.',
        categoryId: healthCategory.id,
        authorId: admin.id,
        priority: 'HIGH',
        status: 'PUBLISHED',
        publishedAt: new Date(),
      },
    });
  }

  console.log('✅ Announcements created');

  // Create listing categories
  const listingCategories = [
    { name: 'Agriculture & Food', description: 'Farm produce and food items', displayOrder: 1 },
    { name: 'Clothing & Fashion', description: 'Clothing and accessories', displayOrder: 2 },
    { name: 'Home & Garden', description: 'Home and garden items', displayOrder: 3 },
    { name: 'Electronics', description: 'Electronic devices and accessories', displayOrder: 4 },
    { name: 'Crafts & Handmade', description: 'Handmade crafts and artwork', displayOrder: 5 },
    { name: 'Services', description: 'Professional services', displayOrder: 6 },
  ];

  for (const category of listingCategories) {
    await prisma.listingCategory.upsert({
      where: { name: category.name },
      update: {},
      create: category,
    });
  }

  console.log('✅ Listing categories created');

  // Create marketplace listings
  const electronicsCategory = await prisma.listingCategory.findFirst({
    where: { name: 'Electronics' },
  });

  const foodCategory = await prisma.listingCategory.findFirst({
    where: { name: 'Agriculture & Food' },
  });

  if (electronicsCategory) {
    await prisma.listing.create({
      data: {
        title: 'Samsung Galaxy Phone',
        description: 'Gently used Samsung Galaxy phone in excellent condition. Comes with charger and protective case. Battery life is great. No scratches or damage.',
        price: 45000,
        categoryId: electronicsCategory.id,
        sellerId: user1.id,
        condition: 'LIKE_NEW',
        quantity: 1,
        location: 'Main Street, Community Center',
        status: 'ACTIVE',
        isNegotiable: true,
      },
    });
  }

  if (foodCategory) {
    await prisma.listing.create({
      data: {
        title: 'Fresh Organic Vegetables',
        description: 'Fresh organic vegetables harvested this morning. Includes tomatoes, peppers, onions, and leafy greens. All grown without chemicals.',
        price: 2500,
        categoryId: foodCategory.id,
        sellerId: user2.id,
        condition: 'NEW',
        quantity: 10,
        location: 'Local Farm Stand',
        status: 'ACTIVE',
        isNegotiable: false,
      },
    });
  }

  console.log('✅ Marketplace listings created');

  // Create service categories
  const serviceCategories = [
    { name: 'Health Services', description: 'Medical and health professionals', displayOrder: 1 },
    { name: 'Education', description: 'Teachers and tutors', displayOrder: 2 },
    { name: 'Construction & Trades', description: 'Builders and tradespeople', displayOrder: 3 },
    { name: 'Professional Services', description: 'Lawyers, accountants, consultants', displayOrder: 4 },
    { name: 'Personal Services', description: 'Hairdressers, tailors, photographers', displayOrder: 5 },
    { name: 'Transportation', description: 'Taxi and delivery services', displayOrder: 6 },
  ];

  for (const category of serviceCategories) {
    await prisma.serviceCategory.upsert({
      where: { name: category.name },
      update: {},
      create: category,
    });
  }

  console.log('✅ Service categories created');

  // Create service providers
  const healthServiceCategory = await prisma.serviceCategory.findFirst({
    where: { name: 'Health Services' },
  });

  const constructionCategory = await prisma.serviceCategory.findFirst({
    where: { name: 'Construction & Trades' },
  });

  if (healthServiceCategory) {
    await prisma.serviceProvider.create({
      data: {
        userId: user1.id,
        businessName: 'Dr. John Doe Medical Clinic',
        description: 'General medical practice offering consultations, treatments, and preventive care. 10+ years of experience serving the community. Walk-ins welcome.',
        categoryId: healthServiceCategory.id,
        phone: '+234-800-111-2222',
        email: 'clinic@example.com',
        address: '123 Health Street',
        workingHours: 'Mon-Fri: 8AM-5PM, Sat: 9AM-2PM',
        serviceArea: 'Within 20km radius',
        pricing: 'Consultation: ₦5,000, Home visits available',
        isVerified: true,
      },
    });
  }

  if (constructionCategory) {
    await prisma.serviceProvider.create({
      data: {
        userId: user2.id,
        businessName: 'Jane Smith Construction',
        description: 'Professional construction services including building, renovation, plumbing, and electrical work. Licensed and insured. Free estimates.',
        categoryId: constructionCategory.id,
        phone: '+234-800-333-4444',
        email: 'jane.construction@example.com',
        address: '456 Builder Avenue',
        workingHours: 'Mon-Sat: 7AM-6PM',
        serviceArea: 'Entire community and surrounding areas',
        pricing: 'Rates vary by project, contact for quote',
        isVerified: true,
        isFeatured: true,
      },
    });
  }

  console.log('✅ Service providers created');

  // Create emergency contacts
  const emergencyContacts = [
    {
      name: 'Community Health Center',
      organization: 'Miracle Community Hospital',
      phone: '+234-800-123-4567',
      email: 'emergency@hospital.com',
      type: 'HEALTHCARE',
      description: '24/7 emergency medical services',
      availability: '24/7',
      displayOrder: 1,
      addedBy: admin.id,
    },
    {
      name: 'Local Police Station',
      organization: 'Community Police Department',
      phone: '+234-800-123-4570',
      type: 'SECURITY',
      description: 'Emergency police services',
      availability: '24/7',
      displayOrder: 2,
      addedBy: admin.id,
    },
    {
      name: 'Fire Service',
      organization: 'Community Fire Department',
      phone: '+234-800-123-4572',
      type: 'SECURITY',
      description: 'Fire emergency response',
      availability: '24/7',
      displayOrder: 3,
      addedBy: admin.id,
    },
    {
      name: 'Community Chairman',
      phone: '+234-800-123-4573',
      type: 'COMMUNITY_LEADER',
      description: 'Community leadership contact',
      availability: 'Mon-Fri: 9AM-5PM',
      displayOrder: 4,
      addedBy: admin.id,
    },
  ];

  for (const contact of emergencyContacts) {
    await prisma.emergencyContact.create({
      data: contact,
    });
  }

  console.log('✅ Emergency contacts created');

  console.log('');
  console.log('🎉 Database seed completed successfully!');
  console.log('');
  console.log('📝 Test Credentials:');
  console.log('   Email: admin@miracle.com');
  console.log('   Email: john@miracle.com');
  console.log('   Email: jane@miracle.com');
  console.log('   Password: password123');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
