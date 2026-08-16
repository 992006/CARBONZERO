"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { calculateCarbonFootprint } from "@/lib/carbon";
import { revalidatePath } from "next/cache";

export async function submitActivity(data: {
  category: string;
  subCategory: string;
  value: number;
  unit: string;
}) {
  const session = await getServerSession(authOptions);
  
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const userId = session.user.id;

  // Calculate footprint
  const estimatedCO2e = await calculateCarbonFootprint(
    data.category,
    data.subCategory,
    data.value,
    data.unit
  );

  // Save activity
  const activity = await prisma.activity.create({
    data: {
      userId,
      category: data.category,
      subCategory: data.subCategory,
      value: data.value,
      unit: data.unit,
      estimatedCO2e,
      date: new Date(),
    },
  });

  // Revalidate pages
  revalidatePath("/dashboard");
  revalidatePath("/activities");
  revalidatePath("/analytics");

  return { success: true, activity };
}
