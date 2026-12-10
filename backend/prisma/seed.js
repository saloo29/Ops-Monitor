import { PrismaClient, Prisma } from '@prisma/client';
import { generateIncidentCode } from '../src/utils/generateIncidentCode.js';
import { seededIncidentsData  } from './data/incidents.js';
import { teamsData } from './data/teams.js';
import { usersData } from "./data/users.js";
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log("Starting seed...");
  
  const seedPassword = process.env.SEED_PASSWORD ?? "password123";
  const hashed = await bcrypt.hash(seedPassword, 10)

  console.log("seeding password length:", seedPassword.length); 


  const teams = await Promise.all(
    teamsData.map(team => 
      prisma.team.upsert({
        where : { name :  team.name },
        update: {},
        create: team
      })
    )
  );

  const teamMap = Object.fromEntries(teams.map(t => [t.name, t.teamId]));
  console.log("Teams seeded: ", Object.keys(teamMap));

  const users = await Promise.all(
    usersData.map(({ teamName, ...user }) =>
      prisma.user.upsert({
        where: { email: user.email },
        update: {
          username: user.username,
          role: user.role,
          teamId: teamMap[teamName],
          password: hashed
        },
        create: {
          ...user,
          password: hashed,
          teamId: teamMap[teamName],
        },
      })
    )
  );

  const userMap = Object.fromEntries(
    users.map(user => [user.email, user.userId])
  );

  console.log(`Seeded ${users.length} users.`);

  // 2. Clear old incidents and events  (optional - remove if you want to keep them)
  await prisma.incidentEvent.deleteMany({});
  await prisma.incident.deleteMany({});

  // 3. Batch create incidents
  for (const item of seededIncidentsData) {
    await prisma.$transaction(async (tx) => {
      const incidentCode = await generateIncidentCode(tx);

       await tx.incident.create({
        data: {
          title: item.title,
          description: item.description,
          status: item.status,
          priority: item.priority,

          reporterId: userMap["alex@opsmonitor.com"],
            assigneeId: item.assigneeEmail
              ? userMap[item.assigneeEmail]
              : null,          
          
          teamId: teamMap[item.teamName],

          createdAt: new Date(item.createdAt),
          resolvedAt: item.resolvedAt ? new Date(item.resolvedAt) : null,
          incidentCode
        },
      });
    },
      {

        isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
      }
    )
   
  }

  console.log(`Seeded incidents successfully.`);
}


main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });