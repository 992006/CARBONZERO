import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // 1. Create Emission Factors
  const emissionFactors = [
    { category: "Transportation", activity: "Petrol car", unit: "km", factor: 0.192 },
    { category: "Transportation", activity: "Diesel car", unit: "km", factor: 0.171 },
    { category: "Transportation", activity: "EV", unit: "km", factor: 0.05 },
    { category: "Transportation", activity: "Bus", unit: "km", factor: 0.089 },
    { category: "Transportation", activity: "Train", unit: "km", factor: 0.041 },
    { category: "Transportation", activity: "Motorcycle", unit: "km", factor: 0.103 },
    { category: "Transportation", activity: "Bicycle", unit: "km", factor: 0.0 },
    { category: "Transportation", activity: "Walking", unit: "km", factor: 0.0 },
    { category: "Electricity", activity: "Grid Average", unit: "kWh", factor: 0.42 },
    { category: "Electricity", activity: "Renewable", unit: "kWh", factor: 0.0 },
    { category: "Food", activity: "Beef", unit: "serving", factor: 7.7 },
    { category: "Food", activity: "Chicken", unit: "serving", factor: 1.36 },
    { category: "Food", activity: "Fish", unit: "serving", factor: 1.34 },
    { category: "Food", activity: "Vegetarian", unit: "serving", factor: 0.8 },
    { category: "Food", activity: "Vegan", unit: "serving", factor: 0.5 },
    { category: "Food", activity: "Dairy", unit: "serving", factor: 1.2 },
    { category: "Food", activity: "Mixed diet", unit: "serving", factor: 2.5 },
    { category: "Shopping", activity: "Clothing", unit: "item", factor: 15.0 },
    { category: "Shopping", activity: "Electronics", unit: "item", factor: 50.0 },
    { category: "Shopping", activity: "Furniture", unit: "item", factor: 40.0 },
    { category: "Shopping", activity: "General", unit: "item", factor: 5.0 },
  ];

  for (const factor of emissionFactors) {
    await prisma.emissionFactor.create({
      data: factor,
    });
  }

  console.log("Emission factors seeded.");

  // 2. Create Demo User
  const demoPassword = await bcrypt.hash("Demo@123", 10);
  const user = await prisma.user.create({
    data: {
      name: "Demo User",
      email: "demo@carbonzero.app",
      password: demoPassword,
      country: "Global",
      city: "Demo City",
      lifestyle: "Mixed",
      carbonScore: 72,
      carbonPoints: 350,
      currentStreak: 12,
    },
  });

  console.log("Demo user created.");

  // 3. Create Demo Activities (last 30 days)
  const activities = [];
  const now = new Date();
  
  for (let i = 0; i < 30; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    
    // Transport
    activities.push({
      userId: user.id,
      category: "Transportation",
      subCategory: "Petrol car",
      value: 15,
      unit: "km",
      date: d,
      estimatedCO2e: 15 * 0.192,
    });

    // Electricity
    activities.push({
      userId: user.id,
      category: "Electricity",
      subCategory: "Grid Average",
      value: 10,
      unit: "kWh",
      date: d,
      estimatedCO2e: 10 * 0.42,
    });

    // Food
    activities.push({
      userId: user.id,
      category: "Food",
      subCategory: "Mixed diet",
      value: 3,
      unit: "serving",
      date: d,
      estimatedCO2e: 3 * 2.5,
    });
  }

  for (const act of activities) {
    await prisma.activity.create({ data: act });
  }

  console.log("30 days of activities seeded.");

  // 4. Create Achievements
  const achievements = [
    { name: "First Step", description: "First activity recorded.", icon: "🌱" },
    { name: "7-Day Streak", description: "Tracked for 7 consecutive days.", icon: "🔥" },
    { name: "Green Traveler", description: "Reduced transportation emissions.", icon: "🚲" },
    { name: "Energy Saver", description: "Reduced electricity footprint.", icon: "⚡" },
    { name: "Carbon Champion", description: "Achieved a major reduction goal.", icon: "🏆" },
  ];

  for (const ach of achievements) {
    const created = await prisma.achievement.create({ data: ach });
    if (ach.name === "First Step" || ach.name === "7-Day Streak") {
      await prisma.userAchievement.create({
        data: {
          userId: user.id,
          achievementId: created.id,
        }
      });
    }
  }

  console.log("Achievements and user achievements seeded.");

  // 5. Create Goal
  await prisma.goal.create({
    data: {
      userId: user.id,
      targetPercentage: 15,
      targetCategory: "Transportation",
      deadline: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      startingFootprint: 100, // example kg
      currentFootprint: 90,
      status: "ACTIVE",
    },
  });

  // 6. Create Challenges
  const challenge = await prisma.challenge.create({
    data: {
      title: "Green Commute Challenge",
      description: "Use low-carbon transportation 3 times.",
      durationDays: 7,
      rewardPoints: 100,
      targetAction: "Low Carbon Transport",
      targetCount: 3,
    }
  });

  await prisma.challengeParticipation.create({
    data: {
      userId: user.id,
      challengeId: challenge.id,
      progress: 1,
      status: "ACTIVE",
    }
  });

  console.log("Goal and challenge seeded.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
