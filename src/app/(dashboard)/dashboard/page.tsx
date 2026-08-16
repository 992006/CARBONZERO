import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Leaf, Flame, Trophy, AlertTriangle } from "lucide-react";
import { CategoryDonutChart, WeeklyTrendChart } from "@/components/dashboard/overview-charts";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user) {
    return null;
  }

  const userId = session.user.id;

  // Fetch basic user data
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { carbonScore: true, currentStreak: true, carbonPoints: true },
  });

  // Calculate footprints
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  const monthStart = new Date(now);
  monthStart.setDate(now.getDate() - 30);

  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - 7);

  // Get all activities for the last 30 days
  const recentActivities = await prisma.activity.findMany({
    where: {
      userId,
      date: { gte: monthStart },
    },
    orderBy: { date: 'asc' },
  });

  let todayTotal = 0;
  let weekTotal = 0;
  let monthTotal = 0;

  const categoryTotals: Record<string, number> = {};
  const dailyTotals: Record<string, number> = {};

  // Initialize last 7 days for trend
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    dailyTotals[d.toLocaleDateString("en-US", { weekday: "short" })] = 0;
  }

  recentActivities.forEach(act => {
    monthTotal += act.estimatedCO2e;
    
    if (act.date >= weekStart) {
      weekTotal += act.estimatedCO2e;
      const dayName = act.date.toLocaleDateString("en-US", { weekday: "short" });
      if (dailyTotals[dayName] !== undefined) {
        dailyTotals[dayName] += act.estimatedCO2e;
      }
    }
    
    if (act.date >= todayStart) {
      todayTotal += act.estimatedCO2e;
    }

    if (!categoryTotals[act.category]) {
      categoryTotals[act.category] = 0;
    }
    categoryTotals[act.category] += act.estimatedCO2e;
  });

  const categoryData = Object.entries(categoryTotals)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const trendData = Object.entries(dailyTotals).map(([day, value]) => ({ day, value }));

  const biggestSource = categoryData.length > 0 ? categoryData[0] : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your carbon summary.</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 animate-fade-in">
        {/* Footprint Card */}
        <Card className="bg-gradient-to-br from-primary to-emerald-500 text-primary-foreground border-none hover-card-effect shadow-md shadow-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center justify-between text-primary-foreground/90">
              Today's Footprint
              <Leaf className="h-4 w-4 opacity-75" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-extrabold tracking-tight">{todayTotal.toFixed(2)}</div>
            <p className="text-xs opacity-80 mt-1 font-medium">kg CO₂e</p>
            <div className="mt-4 flex items-center justify-between text-xs bg-black/10 px-3 py-1.5 rounded-md">
              <span className="font-medium">Week: {weekTotal.toFixed(1)}</span>
              <span className="font-medium">Month: {monthTotal.toFixed(1)}</span>
            </div>
          </CardContent>
        </Card>

        {/* Score Card */}
        <Card className="hover-card-effect border-border/50 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Trophy className="h-24 w-24" />
          </div>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
              Carbon Score
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-extrabold">{user?.carbonScore || 0}</div>
            <div className="flex items-center mt-1">
              <span className="text-xs text-muted-foreground">/ 100</span>
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 font-medium">
                {user?.carbonScore && user.carbonScore >= 70 ? "Excellent" : "Good"}
              </span>
            </div>
            <div className="mt-4 pt-1 border-t text-xs text-muted-foreground flex items-center gap-1">
              <Flame className="h-3 w-3 text-orange-500" /> {user?.currentStreak || 0} Day Streak
            </div>
          </CardContent>
        </Card>

        {/* Biggest Source Card */}
        <Card className="hover-card-effect border-border/50 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <AlertTriangle className="h-24 w-24" />
          </div>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
              Biggest Emission Source
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold truncate">
              {biggestSource ? biggestSource.name : "None"}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {biggestSource && monthTotal > 0 
                ? `${Math.round((biggestSource.value / monthTotal) * 100)}% of your footprint` 
                : "Not enough data"}
            </p>
          </CardContent>
        </Card>

        {/* Goal Card */}
        <Card className="hover-card-effect border-border/50 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Daily Goal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayTotal.toFixed(1)} / 1.5</div>
            <p className="text-xs text-muted-foreground mt-1">kg CO₂e</p>
            <Progress value={Math.min((todayTotal / 1.5) * 100, 100)} className="mt-4 h-2" />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 animate-slide-up" style={{ animationDelay: "0.2s", opacity: 0 }}>
        <div className="col-span-4 hover-card-effect">
          <WeeklyTrendChart data={trendData} />
        </div>
        <div className="col-span-3 hover-card-effect">
          <CategoryDonutChart data={categoryData} />
        </div>
      </div>

      {/* AI Insight Placeholder */}
      <Card className="bg-gradient-to-r from-green-50/50 to-emerald-50/50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-900/50 hover-card-effect animate-slide-up" style={{ animationDelay: "0.4s", opacity: 0 }}>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <span className="bg-primary text-primary-foreground p-1 rounded-md text-xs font-bold px-2">AI Insight</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {biggestSource?.name === "Transportation" ? 
              `Transportation is currently your largest emission source (${Math.round((biggestSource.value / monthTotal) * 100)}%). Replacing two car trips this week with public transport or cycling could significantly reduce your estimated footprint.` 
              : `You're doing great! Keep tracking your activities to get personalized recommendations on how to reduce your carbon footprint.`}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
