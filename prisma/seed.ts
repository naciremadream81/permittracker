import { PrismaClient, UserRole, PermitPackageStatus } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const seedUsers = [
  {
    name: 'System Admin',
    email: 'admin@example.com',
    passwordHash: bcrypt.hashSync('ChangeMe123!', 10),
    role: UserRole.ADMIN,
  },
  {
    name: 'Coordinator One',
    email: 'coordinator@example.com',
    passwordHash: bcrypt.hashSync('P@ssw0rd123', 10),
    role: UserRole.PERMIT_COORDINATOR,
  },
  {
    name: 'Billing User',
    email: 'billing@example.com',
    passwordHash: bcrypt.hashSync('B1lling#321', 10),
    role: UserRole.BILLING,
  },
];

const seedCustomers = [
  {
    fullName: 'John Smith',
    companyName: null,
    phone: '555-111-2222',
    email: 'john.smith@example.com',
    serviceCity: 'Lakeland',
    serviceState: 'FL',
  },
  {
    fullName: 'Mary Doe',
    companyName: 'Doe Holdings LLC',
    phone: '555-333-4444',
    email: 'mary@example.com',
    serviceCity: 'Tampa',
    serviceState: 'FL',
  },
];

const seedContractors = [
  {
    businessName: 'Sunrise Electrical',
    contactPerson: 'Mike Allen',
    tradeType: 'Electrical',
    licenseNumber: 'EC-0001234',
  },
  {
    businessName: 'Florida Roofing Group',
    contactPerson: 'Dana Wells',
    tradeType: 'Roofing',
    licenseNumber: 'CCC-0098765',
  },
];

const seedPackages = [
  {
    packageNumber: 'PKG-00001',
    title: 'Residential Service Upgrade',
    status: PermitPackageStatus.GATHERING_DOCUMENTS,
    county: 'Polk',
    city: 'Lakeland',
  },
  {
    packageNumber: 'PKG-00002',
    title: 'Roof Replacement',
    status: PermitPackageStatus.DRAFT,
    county: 'Hillsborough',
    city: 'Tampa',
  },
];

async function main() {
  console.log(`Starting seeding ...`);

  // Optional: clean up existing data
  // await prisma.user.deleteMany();
  // await prisma.customer.deleteMany();
  // await prisma.contractor.deleteMany();
  // await prisma.permitPackage.deleteMany();

  const createdUsers = await prisma.user.createMany({ data: seedUsers, skipDuplicates: true });
  console.log(`Created ${createdUsers.count} users`);

  const createdCustomers = await prisma.customer.createMany({ data: seedCustomers, skipDuplicates: true });
  console.log(`Created ${createdCustomers.count} customers`);

  const createdContractors = await prisma.contractor.createMany({ data: seedContractors, skipDuplicates: true });
  console.log(`Created ${createdContractors.count} contractors`);

  // Create sample packages
  const createdPackages = await prisma.permitPackage.createMany({ data: seedPackages, skipDuplicates: true });
  console.log(`Created ${createdPackages.count} permit packages`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
