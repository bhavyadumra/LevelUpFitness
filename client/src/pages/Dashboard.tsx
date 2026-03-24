import { useQuery, useMutation } from "@tanstack/react-query";
import { Swords, Zap, Heart, Brain, Battery, Trophy } from "lucide-react";
import { useState, useEffect } from "react";
import { StatCard } from "@/components/StatCard";
import { XPBar } from "@/components/XPBar";
import { MissionCard } from "@/components/MissionCard";
import { CharacterPreview } from "@/components/CharacterPreview";
import { LevelUpEffect } from "@/components/LevelUpEffect";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { User, Mission } from "@shared/schema";

export default function Dashboard() {
  const { toast } = useToast();
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [previousLevel, setPreviousLevel] = useState<number | null>(null);

  const { data: user, isLoading: userLoading } = useQuery<User>({
    queryKey: ["/api/user"],
  });

  const { data: missions = [], isLoading: missionsLoading } = useQuery<Mission[]>({
    queryKey: ["/api/missions"],
  });

  const completeMissionMutation = useMutation({
    mutationFn: async (missionId: string) => {
      return apiRequest("POST", "/api/missions/complete", { missionId }) as unknown as Promise<{ user: User; mission: Mission }>;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      queryClient.invalidateQueries({ queryKey: ["/api/missions"] });
      
      if (data.user.level > (previousLevel || data.user.level)) {
        setShowLevelUp(true);
        setTimeout(() => setShowLevelUp(false), 3000);
      }
      
      toast({
        title: "Mission Complete!",
        description: `+${data.mission.xpReward} XP gained`,
      });
    },
  });

  useEffect(() => {
    if (user && previousLevel === null) {
      setPreviousLevel(user.level);
    } else if (user && user.level > (previousLevel || 0)) {
      setPreviousLevel(user.level);
    }
  }, [user, previousLevel]);

  if (userLoading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your realm...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const maxXP = user.level * 100;
  const activeMissions = missions.filter(m => !m.completed).slice(0, 5);

  return (
    <div className="min-h-screen pt-24 pb-12">
      <LevelUpEffect show={showLevelUp} newLevel={user.level} />
      
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-heading font-bold mb-2">
            Welcome back, <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">{user.username}</span>
          </h1>
          <p className="text-muted-foreground text-lg">{user.title} • Continue your ascension</p>
        </div>

        <div className="mb-8">
          <XPBar currentXP={user.xp} maxXP={maxXP} level={user.level} animate />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <StatCard icon={Swords} label="Strength" value={user.strength} />
              <StatCard icon={Zap} label="Agility" value={user.agility} />
              <StatCard icon={Heart} label="Endurance" value={user.endurance} />
              <StatCard icon={Brain} label="Intelligence" value={user.intelligence} />
              <StatCard icon={Battery} label="Stamina" value={user.stamina} />
            </div>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-heading font-bold flex items-center gap-2">
                  <Trophy className="w-6 h-6 text-primary" />
                  Active Missions
                </h2>
              </div>
              
              {missionsLoading ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
                </div>
              ) : activeMissions.length > 0 ? (
                <div className="space-y-4">
                  {activeMissions.map((mission) => (
                    <MissionCard
                      key={mission.id}
                      mission={mission}
                      onComplete={completeMissionMutation.mutate}
                      isCompleting={completeMissionMutation.isPending}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  No active missions. Check back tomorrow!
                </p>
              )}
            </Card>
          </div>

          <div className="space-y-6">
            <CharacterPreview user={user} />
            
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <h3 className="font-heading font-bold text-lg mb-4">Progress Stats</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Missions Completed</span>
                    <span className="font-mono font-bold">{user.completedMissions}</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-chart-3 to-chart-4" 
                      style={{ width: `${Math.min((user.completedMissions / 50) * 100, 100)}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Total XP Earned</span>
                    <span className="font-mono font-bold">{user.xp + ((user.level - 1) * 100)}</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
