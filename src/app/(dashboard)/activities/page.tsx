import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ActivityForm } from "@/components/dashboard/activity-form";

export default async function ActivitiesPage() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user) {
    return null;
  }

  // Fetch emission factors to populate dropdowns
  const rawFactors = await prisma.emissionFactor.findMany({
    where: { active: true },
  });

  const emissionFactors = rawFactors.reduce((acc: any, factor) => {
    if (!acc[factor.category]) acc[factor.category] = [];
    acc[factor.category].push(factor);
    return acc;
  }, {});

  // Fetch recent history
  const history = await prisma.activity.findMany({
    where: { userId: session.user.id },
    orderBy: { date: 'desc' },
    take: 10,
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Activity Tracker</h1>
        <p className="text-muted-foreground">Log your daily activities to track your carbon footprint.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Tabs defaultValue="Transportation" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-4">
              <TabsTrigger value="Transportation">Transport</TabsTrigger>
              <TabsTrigger value="Electricity">Energy</TabsTrigger>
              <TabsTrigger value="Food">Food</TabsTrigger>
              <TabsTrigger value="Shopping">Shopping</TabsTrigger>
            </TabsList>
            
            {["Transportation", "Electricity", "Food", "Shopping"].map(category => (
              <TabsContent key={category} value={category}>
                <Card>
                  <CardHeader>
                    <CardTitle>Log {category}</CardTitle>
                    <CardDescription>Enter details to calculate estimated CO₂e.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ActivityForm 
                      category={category} 
                      factors={emissionFactors[category] || []} 
                    />
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
        
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest tracked items</CardDescription>
            </CardHeader>
            <CardContent>
              {history.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">No activities logged yet.</p>
              ) : (
                <div className="space-y-4">
                  {history.map(act => (
                    <div key={act.id} className="flex justify-between items-center text-sm border-b pb-2 last:border-0 last:pb-0">
                      <div>
                        <p className="font-medium">{act.subCategory || act.category}</p>
                        <p className="text-xs text-muted-foreground">
                          {act.value} {act.unit} • {act.date.toLocaleDateString()}
                        </p>
                      </div>
                      <div className="font-bold text-primary">
                        +{act.estimatedCO2e.toFixed(1)} <span className="text-xs opacity-70">kg</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
