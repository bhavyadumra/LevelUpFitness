import { useQuery } from "@tanstack/react-query";
import { Trophy, Crown, Medal } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { User } from "@shared/schema";

export default function Leaderboard() {
  const { data: leaderboard = [], isLoading } = useQuery<User[]>({
    queryKey: ["/api/leaderboard"],
  });

  const { data: currentUser } = useQuery<User>({
    queryKey: ["/api/user"],
  });

  const getRankIcon = (position: number) => {
    if (position === 1) return <Crown className="w-5 h-5 text-yellow-500" />;
    if (position === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (position === 3) return <Medal className="w-5 h-5 text-amber-600" />;
    return <span className="text-muted-foreground font-mono font-bold">#{position}</span>;
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-heading font-bold mb-2 bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
            LEADERBOARD
          </h1>
          <p className="text-muted-foreground text-lg">Compete with other Shadow Monarchs</p>
        </div>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          ) : leaderboard.length > 0 ? (
            <div className="space-y-3">
              {leaderboard.map((user, index) => {
                const position = index + 1;
                const isCurrentUser = currentUser?.id === user.id;
                
                return (
                  <div
                    key={user.id}
                    className={`p-4 rounded-md border transition-colors ${
                      isCurrentUser
                        ? 'bg-primary/10 border-primary/30'
                        : 'bg-secondary/20 border-border hover-elevate'
                    }`}
                    data-testid={`leaderboard-rank-${position}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-10">
                        {getRankIcon(position)}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-heading font-bold">{user.username}</h3>
                          {isCurrentUser && (
                            <Badge className="bg-primary/20 text-primary border-primary/30 text-xs">
                              You
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground uppercase tracking-wider">
                          {user.title}
                        </p>
                      </div>

                      <div className="text-right space-y-1">
                        <div className="flex items-center gap-2">
                          <Trophy className="w-4 h-4 text-primary" />
                          <span className="font-mono font-bold">Level {user.level}</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {user.xp} XP
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Completed</p>
                        <p className="font-mono font-bold text-chart-3">{user.completedMissions}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <Trophy className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">No rankings yet. Be the first to climb!</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
