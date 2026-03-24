import { motion } from "framer-motion";
import { CheckCircle2, Circle, Trophy } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Mission } from "@shared/schema";

interface MissionCardProps {
  mission: Mission;
  onComplete: (missionId: string) => void;
  isCompleting?: boolean;
}

export function MissionCard({ mission, onComplete, isCompleting }: MissionCardProps) {
  const typeColors = {
    daily: "bg-chart-3/20 text-chart-3 border-chart-3/30",
    weekly: "bg-chart-4/20 text-chart-4 border-chart-4/30",
    bonus: "bg-chart-5/20 text-chart-5 border-chart-5/30",
  };

  const typeColor = typeColors[mission.type as keyof typeof typeColors] || typeColors.daily;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={`p-4 border-primary/20 ${mission.completed ? 'bg-card/30' : 'bg-card/50 backdrop-blur-sm hover-elevate'}`}>
        <div className="flex items-start gap-4">
          <div className="mt-1">
            {mission.completed ? (
              <CheckCircle2 className="w-6 h-6 text-chart-3" />
            ) : (
              <Circle className="w-6 h-6 text-muted-foreground" />
            )}
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <h3 className={`font-heading font-semibold text-lg ${mission.completed ? 'text-muted-foreground line-through' : ''}`}>
                  {mission.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {mission.description}
                </p>
              </div>
              <Badge className={`${typeColor} uppercase text-xs px-2`}>
                {mission.type}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-primary" />
                <span className="font-mono font-bold text-primary">+{mission.xpReward} XP</span>
              </div>
              {!mission.completed && (
                <Button
                  size="sm"
                  onClick={() => onComplete(mission.id)}
                  disabled={isCompleting}
                  className="bg-primary hover:bg-primary/90"
                  data-testid={`button-complete-mission-${mission.id}`}
                >
                  {isCompleting ? "Completing..." : "Complete"}
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
