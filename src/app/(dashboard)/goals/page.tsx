import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Target, PlusCircle, CheckCircle2 } from "lucide-react";

export default async function GoalsPage() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user) {
    return null;
  }

  const goals = await prisma.goal.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Goals</h1>
          <p className="text-muted-foreground">Set and track your carbon reduction targets.</p>
        </div>
        <Button className="gap-2">
          <PlusCircle size={16} /> New Goal
        </Button>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map(goal => {
          const progressPercentage = goal.currentFootprint 
            ? Math.min(100, Math.max(0, ((goal.startingFootprint - goal.currentFootprint) / (goal.startingFootprint * (goal.targetPercentage / 100))) * 100))
            : 0;
            
          const daysLeft = Math.ceil((new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
            
          return (
            <Card key={goal.id} className="relative overflow-hidden">
              {goal.status === "COMPLETED" && (
                <div className="absolute top-0 right-0 p-2 text-primary">
                  <CheckCircle2 size={24} />
                </div>
              )}
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Target className="text-primary h-5 w-5" />
                  <CardTitle className="text-lg">Reduce {goal.targetCategory}</CardTitle>
                </div>
                <CardDescription>
                  Target: {goal.targetPercentage}% reduction
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Progress</span>
                    <span className="font-bold">{progressPercentage.toFixed(0)}%</span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Current</p>
                    <p className="font-semibold">{goal.currentFootprint} kg</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-1">Target</p>
                    <p className="font-semibold">{goal.startingFootprint * (1 - goal.targetPercentage / 100)} kg</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="bg-muted/50 text-xs text-muted-foreground py-3">
                {daysLeft > 0 ? `${daysLeft} days remaining` : "Deadline passed"}
              </CardFooter>
            </Card>
          );
        })}
        
        {goals.length === 0 && (
          <div className="col-span-full py-12 text-center text-muted-foreground border-2 border-dashed rounded-xl">
            <Target className="mx-auto h-12 w-12 opacity-20 mb-4" />
            <p>You haven't set any goals yet.</p>
            <Button variant="outline" className="mt-4">Create your first goal</Button>
          </div>
        )}
      </div>
    </div>
  );
}
