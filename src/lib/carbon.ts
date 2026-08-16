import { prisma } from "@/lib/prisma";

export async function calculateCarbonFootprint(
  category: string,
  activity: string,
  value: number,
  unit: string
): Promise<number> {
  const factor = await prisma.emissionFactor.findFirst({
    where: {
      category,
      activity,
      unit,
      active: true,
    },
  });

  if (!factor) {
    throw new Error(`Emission factor not found for ${category} - ${activity} (${unit})`);
  }

  // Calculate CO2e in kg
  return value * factor.factor;
}

export async function getUserTotalFootprint(userId: string, days = 30) {
  const dateLimit = new Date();
  dateLimit.setDate(dateLimit.getDate() - days);

  const activities = await prisma.activity.findMany({
    where: {
      userId,
      date: {
        gte: dateLimit,
      },
    },
  });

  return activities.reduce((acc, curr) => acc + curr.estimatedCO2e, 0);
}

export async function getCategoryBreakdown(userId: string, days = 30) {
  const dateLimit = new Date();
  dateLimit.setDate(dateLimit.getDate() - days);

  const activities = await prisma.activity.findMany({
    where: {
      userId,
      date: {
        gte: dateLimit,
      },
    },
  });

  const breakdown: Record<string, number> = {};
  
  activities.forEach(act => {
    if (!breakdown[act.category]) {
      breakdown[act.category] = 0;
    }
    breakdown[act.category] += act.estimatedCO2e;
  });

  return Object.entries(breakdown).map(([name, value]) => ({ name, value }));
}
