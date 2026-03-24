import { motion } from "framer-motion";
import { Link } from "wouter";
import { Sparkles, Swords, Trophy, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import heroImage from "@assets/generated_images/Shadow_Monarch_hero_background_27d53b45.png";

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-background/50 to-background" />
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-block mb-6"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="w-16 h-16 text-primary mx-auto" />
            </motion.div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-heading font-bold mb-6 bg-gradient-to-r from-primary via-chart-2 to-primary bg-clip-text text-transparent leading-tight">
              WELCOME, SHADOW MONARCH
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Transform your fitness journey into an epic RPG adventure. Complete missions, gain XP, level up your stats, and become the ultimate Shadow Monarch.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/auth">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-heading shadow-lg shadow-primary/50"
                  data-testid="button-begin-ascension"
                >
                  <Swords className="w-5 h-5 mr-2" />
                  BEGIN YOUR ASCENSION
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        />
      </section>

      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              YOUR JOURNEY AWAITS
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every workout, every meal, every goal—transformed into XP that makes you stronger
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 hover-elevate h-full">
                <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4">
                  <Trophy className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">Epic Missions</h3>
                <p className="text-muted-foreground">
                  Complete daily, weekly, and boss missions to earn XP and unlock new abilities
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 hover-elevate h-full">
                <div className="p-3 rounded-lg bg-chart-3/10 w-fit mb-4">
                  <TrendingUp className="w-8 h-8 text-chart-3" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">Level Up Stats</h3>
                <p className="text-muted-foreground">
                  Increase your Strength, Agility, Endurance, Intelligence, and Stamina with each level
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 hover-elevate h-full">
                <div className="p-3 rounded-lg bg-chart-2/10 w-fit mb-4">
                  <Sparkles className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-3">Character Evolution</h3>
                <p className="text-muted-foreground">
                  Unlock auras, cloaks, and weapons as you progress on your path to Shadow Monarch
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
