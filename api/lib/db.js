import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis;

const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export async function initializeDatabase() {
  // Prisma handles migrations separately - this is just a connection check
  try {
    await prisma.$connect();
    return true;
  } catch (error) {
    console.error('Database connection error:', error);
    return false;
  }
}

export async function getAllMembers() {
  const members = await prisma.teamMember.findMany({
    orderBy: { id: 'asc' }
  });
  return members.map(formatMember);
}

export async function getMemberById(id) {
  const member = await prisma.teamMember.findUnique({
    where: { id: parseInt(id) }
  });
  return member ? formatMember(member) : null;
}

export async function createMember(member) {
  const created = await prisma.teamMember.create({
    data: {
      name: member.name,
      image: member.image,
      specializations: member.specializations || [],
      availability: member.availability,
      phone: member.contact?.phone || '',
      email: member.contact?.email || '',
      description: member.description,
    }
  });
  return formatMember(created);
}

export async function updateMember(id, member) {
  const updated = await prisma.teamMember.update({
    where: { id: parseInt(id) },
    data: {
      name: member.name,
      image: member.image,
      specializations: member.specializations || [],
      availability: member.availability,
      phone: member.contact?.phone || '',
      email: member.contact?.email || '',
      description: member.description,
    }
  });
  return formatMember(updated);
}

export async function deleteMember(id) {
  try {
    await prisma.teamMember.delete({
      where: { id: parseInt(id) }
    });
    return true;
  } catch {
    return false;
  }
}

export async function seedDatabase(members) {
  // Clear existing data
  await prisma.teamMember.deleteMany();

  // Insert all members
  for (const member of members) {
    await prisma.teamMember.create({
      data: {
        name: member.name,
        image: member.image,
        specializations: member.specializations || [],
        availability: member.availability,
        phone: member.contact?.phone || '',
        email: member.contact?.email || '',
        description: member.description,
      }
    });
  }

  return await getAllMembers();
}

function formatMember(row) {
  return {
    id: row.id,
    name: row.name,
    image: row.image,
    specializations: row.specializations || [],
    availability: row.availability,
    contact: {
      phone: row.phone || '',
      email: row.email || '',
    },
    description: row.description,
  };
}

export { prisma };
