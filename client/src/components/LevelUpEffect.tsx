import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

interface LevelUpEffectProps {
  show: boolean;
  newLevel: number;
}

export function LevelUpEffect({ show, newLevel }: LevelUpEffectProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-primary/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          
          <motion.div
            className="relative text-center"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ duration: 0.5, ease: "backOut" }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary via-chart-2 to-primary rounded-full blur-3xl"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            
            <div className="relative p-12 bg-card/90 backdrop-blur-lg rounded-2xl border-2 border-primary shadow-2xl">
              <Sparkles className="w-16 h-16 mx-auto mb-4 text-primary animate-glow-pulse" />
              <h2 className="text-5xl font-heading font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent mb-2">
                LEVEL UP!
              </h2>
              <p className="text-3xl font-mono font-bold text-foreground">
                Level {newLevel}
              </p>
              <p className="text-sm text-muted-foreground mt-2 uppercase tracking-widest">
                Your power increases
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
