import { sql } from '@vercel/postgres';

export async function initializeDatabase() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS team_members (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        image VARCHAR(500),
        specializations TEXT[],
        availability VARCHAR(255),
        phone VARCHAR(100),
        email VARCHAR(255),
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    return true;
  } catch (error) {
    console.error('Database initialization error:', error);
    return false;
  }
}

export async function getAllMembers() {
  const { rows } = await sql`
    SELECT * FROM team_members ORDER BY id ASC
  `;
  return rows.map(formatMember);
}

export async function getMemberById(id) {
  const { rows } = await sql`
    SELECT * FROM team_members WHERE id = ${id}
  `;
  return rows[0] ? formatMember(rows[0]) : null;
}

export async function createMember(member) {
  const { rows } = await sql`
    INSERT INTO team_members (name, image, specializations, availability, phone, email, description)
    VALUES (
      ${member.name},
      ${member.image},
      ${member.specializations},
      ${member.availability},
      ${member.contact?.phone || ''},
      ${member.contact?.email || ''},
      ${member.description}
    )
    RETURNING *
  `;
  return formatMember(rows[0]);
}

export async function updateMember(id, member) {
  const { rows } = await sql`
    UPDATE team_members SET
      name = ${member.name},
      image = ${member.image},
      specializations = ${member.specializations},
      availability = ${member.availability},
      phone = ${member.contact?.phone || ''},
      email = ${member.contact?.email || ''},
      description = ${member.description},
      updated_at = CURRENT_TIMESTAMP
    WHERE id = ${id}
    RETURNING *
  `;
  return rows[0] ? formatMember(rows[0]) : null;
}

export async function deleteMember(id) {
  const { rowCount } = await sql`
    DELETE FROM team_members WHERE id = ${id}
  `;
  return rowCount > 0;
}

export async function seedDatabase(members) {
  // Clear existing data
  await sql`DELETE FROM team_members`;

  // Insert all members
  for (const member of members) {
    await createMember(member);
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

export { sql };
