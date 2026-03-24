import { motion } from "framer-motion";
import { Crown, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { User } from "@shared/schema";

interface CharacterPreviewProps {
  user: User;
}

const auraColors = {
  purple: "from-purple-500/50 to-violet-500/50",
  blue: "from-blue-500/50 to-cyan-500/50",
  red: "from-red-500/50 to-orange-500/50",
  green: "from-green-500/50 to-emerald-500/50",
  gold: "from-yellow-500/50 to-amber-500/50",
};

export function CharacterPreview({ user }: CharacterPreviewProps) {
  const auraGradient = auraColors[user.auraColor as keyof typeof auraColors] || auraColors.purple;

  return (
    <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      
      <div className="relative space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-heading font-bold">{user.username}</h3>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">{user.title}</p>
          </div>
          {user.level >= 10 && (
            <Crown className="w-6 h-6 text-primary animate-glow-pulse" />
          )}
        </div>

        <div className="relative flex items-center justify-center py-8">
          <motion.div
            className={`absolute inset-0 bg-gradient-to-r ${auraGradient} rounded-full blur-2xl opacity-50`}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.5, 0.7, 0.5],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          <motion.div
            className="relative w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center border-2 border-primary/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-16 h-16 text-primary" />
          </motion.div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2 rounded-md bg-primary/5">
            <p className="text-xs text-muted-foreground uppercase">Aura</p>
            <p className="font-heading font-semibold capitalize">{user.auraColor}</p>
          </div>
          <div className="p-2 rounded-md bg-primary/5">
            <p className="text-xs text-muted-foreground uppercase">Cloak</p>
            <p className="font-heading font-semibold capitalize">{user.cloak}</p>
          </div>
          <div className="p-2 rounded-md bg-primary/5">
            <p className="text-xs text-muted-foreground uppercase">Weapon</p>
            <p className="font-heading font-semibold capitalize">{user.weapon}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
