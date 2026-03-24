import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface XPBarProps {
  currentXP: number;
  maxXP: number;
  level: number;
  animate?: boolean;
}

export function XPBar({ currentXP, maxXP, level, animate = false }: XPBarProps) {
  const [displayXP, setDisplayXP] = useState(animate ? 0 : currentXP);
  const percentage = (displayXP / maxXP) * 100;

  useEffect(() => {
    if (animate) {
      const timer = setTimeout(() => setDisplayXP(currentXP), 100);
      return () => clearTimeout(timer);
    } else {
      setDisplayXP(currentXP);
    }
  }, [currentXP, animate]);

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl font-heading font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
            LEVEL {level}
          </span>
        </div>
        <span className="text-sm font-mono text-muted-foreground">
          {currentXP} / {maxXP} XP
        </span>
      </div>
      <div className="relative h-4 bg-secondary/50 rounded-full overflow-hidden border border-primary/20">
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-chart-2 to-primary rounded-full"
          initial={{ width: animate ? "0%" : `${percentage}%` }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          style={{
            boxShadow: "0 0 20px rgba(168, 85, 247, 0.5)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
      </div>
    </div>
  );
}
