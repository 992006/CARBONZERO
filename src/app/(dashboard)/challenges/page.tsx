import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trophy, Medal, Crown } from "lucide-react";

export default async function ChallengesPage() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user) {
    return null;
  }

  const challenges = await prisma.challenge.findMany({
    include: {
      participations: {
        where: { userId: session.user.id }
      }
    }
  });

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { carbonPoints: true }
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Challenges & Leaderboard</h1>
          <p className="text-muted-foreground">Compete with the community and earn rewards.</p>
        </div>
        <div className="flex items-center gap-3 bg-primary/10 px-4 py-2 rounded-lg text-primary border border-primary/20">
          <Crown size={20} />
          <div>
            <div className="text-xs font-bold uppercase tracking-wider">Your Points</div>
            <div className="text-xl font-black">{user?.carbonPoints || 0} pts</div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-xl font-semibold">Active Challenges</h2>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {challenges.map(challenge => {
              const participation = challenge.participations[0];
              
              return (
                <Card key={challenge.id} className={participation ? "border-primary/50 shadow-sm" : ""}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <Badge variant="secondary" className="mb-2">{challenge.durationDays} Days</Badge>
                      <div className="flex items-center text-primary font-bold text-sm">
                        <Trophy size={14} className="mr-1" />
                        {challenge.rewardPoints} pts
                      </div>
                    </div>
                    <CardTitle className="text-lg">{challenge.title}</CardTitle>
                    <CardDescription>{challenge.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {participation ? (
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-medium">
                          <span>Progress</span>
                          <span>{participation.progress} / {challenge.targetCount}</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full" 
                            style={{ width: `${Math.min(100, (participation.progress / challenge.targetCount) * 100)}%` }}
                          />
                        </div>
                        <p className="text-xs text-center text-muted-foreground pt-2">
                          {participation.progress >= challenge.targetCount ? "Completed!" : "Keep going!"}
                        </p>
                      </div>
                    ) : (
                      <Button className="w-full" variant="outline">Join Challenge</Button>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
        
        <div>
          <h2 className="text-xl font-semibold mb-6">Global Leaderboard</h2>
          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {[
                  { rank: 1, name: "Sarah J.", points: 2450, isUser: false },
                  { rank: 2, name: "David M.", points: 1980, isUser: false },
                  { rank: 3, name: "Demo User", points: user?.carbonPoints || 350, isUser: true },
                  { rank: 4, name: "Emma W.", points: 120, isUser: false },
                ].map((row) => (
                  <div key={row.rank} className={`flex items-center p-4 ${row.isUser ? "bg-primary/5" : ""}`}>
                    <div className="w-8 flex justify-center mr-4">
                      {row.rank === 1 ? <Medal className="text-yellow-500" /> : 
                       row.rank === 2 ? <Medal className="text-gray-400" /> :
                       row.rank === 3 ? <Medal className="text-amber-600" /> :
                       <span className="font-bold text-muted-foreground">{row.rank}</span>}
                    </div>
                    <div className="flex-1 font-medium flex items-center gap-2">
                      {row.name}
                      {row.isUser && <Badge className="text-[10px] h-5 px-1.5" variant="default">YOU</Badge>}
                    </div>
                    <div className="font-bold">{row.points}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
