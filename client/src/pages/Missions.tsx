import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Trophy, Calendar, Star } from "lucide-react";
import { MissionCard } from "@/components/MissionCard";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Mission } from "@shared/schema";

export default function Missions() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"daily" | "weekly" | "bonus">("daily");

  const { data: missions = [], isLoading } = useQuery<Mission[]>({
    queryKey: ["/api/missions"],
  });

  const completeMissionMutation = useMutation({
    mutationFn: async (missionId: string) => {
      return apiRequest("POST", "/api/missions/complete", { missionId }) as unknown as Promise<{ user: any; mission: Mission }>;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      queryClient.invalidateQueries({ queryKey: ["/api/missions"] });
      
      toast({
        title: "Mission Complete!",
        description: `+${data.mission.xpReward} XP gained`,
      });
    },
  });

  const dailyMissions = missions.filter(m => m.type === "daily");
  const weeklyMissions = missions.filter(m => m.type === "weekly");
  const bonusMissions = missions.filter(m => m.type === "bonus");

  const renderMissionList = (missionList: Mission[], emptyMessage: string) => {
    if (isLoading) {
      return (
        <div className="text-center py-12">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      );
    }

    if (missionList.length === 0) {
      return (
        <div className="text-center py-12">
          <p className="text-muted-foreground">{emptyMessage}</p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {missionList.map((mission) => (
          <MissionCard
            key={mission.id}
            mission={mission}
            onComplete={completeMissionMutation.mutate}
            isCompleting={completeMissionMutation.isPending}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-heading font-bold mb-2 bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
            MISSIONS
          </h1>
          <p className="text-muted-foreground text-lg">Complete quests to gain XP and level up</p>
        </div>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="daily" className="gap-2" data-testid="tab-daily">
              <Calendar className="w-4 h-4" />
              Daily
            </TabsTrigger>
            <TabsTrigger value="weekly" className="gap-2" data-testid="tab-weekly">
              <Trophy className="w-4 h-4" />
              Weekly
            </TabsTrigger>
            <TabsTrigger value="bonus" className="gap-2" data-testid="tab-bonus">
              <Star className="w-4 h-4" />
              Bonus
            </TabsTrigger>
          </TabsList>

          <TabsContent value="daily">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="mb-4">
                <h2 className="text-xl font-heading font-bold">Daily Missions</h2>
                <p className="text-sm text-muted-foreground">Reset every 24 hours</p>
              </div>
              {renderMissionList(dailyMissions, "No daily missions available. Check back tomorrow!")}
            </Card>
          </TabsContent>

          <TabsContent value="weekly">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="mb-4">
                <h2 className="text-xl font-heading font-bold">Weekly Challenges</h2>
                <p className="text-sm text-muted-foreground">Higher XP rewards, reset every week</p>
              </div>
              {renderMissionList(weeklyMissions, "No weekly missions available. Check back next week!")}
            </Card>
          </TabsContent>

          <TabsContent value="bonus">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="mb-4">
                <h2 className="text-xl font-heading font-bold">Bonus Missions</h2>
                <p className="text-sm text-muted-foreground">Special missions with extra rewards</p>
              </div>
              {renderMissionList(bonusMissions, "No bonus missions available right now!")}
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
