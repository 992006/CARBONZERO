import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { SimulatorClient } from "@/components/dashboard/simulator-client";

export default async function SimulatorPage() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user) {
    return null;
  }

  const rawFactors = await prisma.emissionFactor.findMany({
    where: { active: true },
  });

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">What-If Simulator</h1>
        <p className="text-muted-foreground">Experiment with alternative choices to see their impact.</p>
      </div>
      
      <SimulatorClient factors={rawFactors} />
    </div>
  );
}
