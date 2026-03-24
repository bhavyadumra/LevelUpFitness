import { useQuery } from "@tanstack/react-query";
import { BookOpen, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { LoreContent } from "@shared/schema";
import { motion } from "framer-motion";

export default function Lore() {
  const { data: loreChapters = [], isLoading } = useQuery<LoreContent[]>({
    queryKey: ["/api/lore"],
  });

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8 text-center">
          <div className="inline-block p-4 rounded-full bg-primary/10 mb-4">
            <BookOpen className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
            THE SHADOW MONARCH'S JOURNEY
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the ancient legends and the path to ultimate power
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        ) : loreChapters.length > 0 ? (
          <div className="space-y-8">
            {loreChapters.map((chapter, index) => (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full" />
                  
                  <div className="relative">
                    <div className="flex items-center gap-3 mb-4">
                      <Sparkles className="w-5 h-5 text-primary" />
                      <span className="text-sm uppercase tracking-widest text-muted-foreground font-medium">
                        Chapter {chapter.chapter}
                      </span>
                    </div>
                    
                    <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">
                      {chapter.title}
                    </h2>
                    
                    <div className="prose prose-invert max-w-none">
                      <p className="text-foreground/90 leading-relaxed whitespace-pre-line">
                        {chapter.content}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <Card className="p-12 bg-card/50 backdrop-blur-sm border-primary/20 text-center">
            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">
              The ancient texts are being transcribed. Check back soon for the Shadow Monarch's lore.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
