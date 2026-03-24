import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: number;
  change?: number;
}

export function StatCard({ icon: Icon, label, value, change }: StatCardProps) {
  return (
    <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20 hover-elevate">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-md bg-primary/10">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium">
            {label}
          </p>
          <div className="flex items-baseline gap-2">
            <motion.p
              className="text-3xl font-mono font-bold"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {value}
            </motion.p>
            {change !== undefined && change !== 0 && (
              <span className="text-sm text-chart-3">
                +{change}
              </span>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
