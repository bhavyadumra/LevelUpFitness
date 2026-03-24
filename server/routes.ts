import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertUserSchema, 
  loginSchema, 
  insertMissionSchema,
  insertNutritionLogSchema,
  updateCharacterSchema,
  completeMissionSchema,
  type User
} from "@shared/schema";
import bcrypt from "bcrypt";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication middleware
  const requireAuth = (req: any, res: any, next: any) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    next();
  };

  // Get current user
  app.get("/api/user", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const user = await storage.getUser(req.session.userId);
    if (!user) {
      req.session.destroy(() => {});
      return res.status(404).json({ error: "User not found" });
    }

    const { password, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  });

  // Register
  app.post("/api/register", async (req, res) => {
    try {
      const data = insertUserSchema.parse(req.body);

      // Check if user already exists
      const existingUser = await storage.getUserByUsername(data.username);
      if (existingUser) {
        return res.status(400).json({ error: "Username already exists" });
      }

      const existingEmail = await storage.getUserByEmail(data.email);
      if (existingEmail) {
        return res.status(400).json({ error: "Email already exists" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(data.password, 10);
      
      // Create user
      const user = await storage.createUser({
        ...data,
        password: hashedPassword,
      });

      // Create initial missions (daily, weekly, bonus)
      const initialMissions = [
        // Daily missions
        { title: "Complete 10 Push-ups", description: "Build upper body strength", xpReward: 50, type: "daily" },
        { title: "Drink 2L of Water", description: "Stay hydrated", xpReward: 30, type: "daily" },
        { title: "Meditate for 10 minutes", description: "Train your mind", xpReward: 40, type: "daily" },
        { title: "Walk 5000 Steps", description: "Get your daily movement in", xpReward: 40, type: "daily" },
        
        // Weekly missions
        { title: "Complete 100 Push-ups", description: "Weekly strength challenge", xpReward: 200, type: "weekly" },
        { title: "Exercise 5 Days This Week", description: "Consistency is key", xpReward: 250, type: "weekly" },
        { title: "Hit Protein Goal Daily", description: "Track nutrition all week", xpReward: 180, type: "weekly" },
        
        // Bonus missions
        { title: "Complete a Boss Fight", description: "Do an intense 30-min workout", xpReward: 300, type: "bonus" },
        { title: "Read 30 Pages", description: "Train your intelligence", xpReward: 100, type: "bonus" },
        { title: "Master a New Skill", description: "Learn something challenging", xpReward: 150, type: "bonus" },
      ];

      for (const mission of initialMissions) {
        await storage.createMission({
          userId: user.id,
          ...mission,
        });
      }

      // Set session
      req.session.userId = user.id;

      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Login
  app.post("/api/login", async (req, res) => {
    try {
      const data = loginSchema.parse(req.body);

      const user = await storage.getUserByUsername(data.username);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const validPassword = await bcrypt.compare(data.password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      req.session.userId = user.id;

      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Logout
  app.post("/api/logout", (req, res) => {
    req.session.destroy((err: any) => {
      if (err) {
        return res.status(500).json({ error: "Logout failed" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  // Get missions
  app.get("/api/missions", requireAuth, async (req, res) => {
    try {
      const missions = await storage.getMissions(req.session.userId!);
      res.json(missions);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Reset daily missions
  app.post("/api/missions/reset-daily", requireAuth, async (req, res) => {
    try {
      await storage.resetDailyMissions(req.session.userId!);
      const missions = await storage.getMissions(req.session.userId!);
      res.json(missions);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Reset weekly missions
  app.post("/api/missions/reset-weekly", requireAuth, async (req, res) => {
    try {
      await storage.resetWeeklyMissions(req.session.userId!);
      const missions = await storage.getMissions(req.session.userId!);
      res.json(missions);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Complete mission
  app.post("/api/missions/complete", requireAuth, async (req, res) => {
    try {
      const { missionId } = completeMissionSchema.parse(req.body);

      const mission = await storage.getMission(missionId);
      if (!mission) {
        return res.status(404).json({ error: "Mission not found" });
      }

      if (mission.userId !== req.session.userId) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      if (mission.completed) {
        return res.status(400).json({ error: "Mission already completed" });
      }

      // Mark mission as complete
      const completedMission = await storage.completeMission(missionId);
      if (!completedMission) {
        return res.status(500).json({ error: "Failed to complete mission" });
      }

      // Get user and update XP
      const user = await storage.getUser(req.session.userId!);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      let newXP = user.xp + mission.xpReward;
      let newLevel = user.level;
      let newStats = {
        strength: user.strength,
        agility: user.agility,
        endurance: user.endurance,
        intelligence: user.intelligence,
        stamina: user.stamina,
      };
      let newTitle = user.title;
      let newAura = user.auraColor;
      let newCloak = user.cloak;
      let newWeapon = user.weapon;

      // Level up logic
      const xpNeeded = user.level * 100;
      if (newXP >= xpNeeded) {
        newLevel++;
        newXP -= xpNeeded;

        // Distribute stat points (5 total points per level)
        const statBoosts = [
          { stat: 'strength', boost: Math.floor(Math.random() * 2) + 1 },
          { stat: 'agility', boost: Math.floor(Math.random() * 2) + 1 },
          { stat: 'endurance', boost: Math.floor(Math.random() * 2) },
          { stat: 'intelligence', boost: Math.floor(Math.random() * 2) },
          { stat: 'stamina', boost: Math.floor(Math.random() * 2) },
        ];

        newStats.strength += statBoosts.find(s => s.stat === 'strength')?.boost || 0;
        newStats.agility += statBoosts.find(s => s.stat === 'agility')?.boost || 0;
        newStats.endurance += statBoosts.find(s => s.stat === 'endurance')?.boost || 0;
        newStats.intelligence += statBoosts.find(s => s.stat === 'intelligence')?.boost || 0;
        newStats.stamina += statBoosts.find(s => s.stat === 'stamina')?.boost || 0;

        // Title progression
        if (newLevel >= 20) newTitle = "Shadow Monarch";
        else if (newLevel >= 15) newTitle = "Sovereign";
        else if (newLevel >= 10) newTitle = "Master";
        else if (newLevel >= 5) newTitle = "Hunter";

        // Auto-unlock cosmetics based on level
        if (newLevel >= 20 && user.auraColor !== 'gold') newAura = 'gold';
        if (newLevel >= 15 && user.cloak === 'monarch') newCloak = 'sovereign';
        if (newLevel >= 12 && user.weapon === 'sword') newWeapon = 'greatsword';
      }

      // Update user
      const updatedUser = await storage.updateUser(req.session.userId!, {
        xp: newXP,
        level: newLevel,
        ...newStats,
        title: newTitle,
        auraColor: newAura,
        cloak: newCloak,
        weapon: newWeapon,
        completedMissions: user.completedMissions + 1,
      });

      if (!updatedUser) {
        return res.status(500).json({ error: "Failed to update user" });
      }

      const { password: _, ...userWithoutPassword } = updatedUser;
      res.json({ user: userWithoutPassword, mission: completedMission });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Update character
  app.patch("/api/character", requireAuth, async (req, res) => {
    try {
      const updates = updateCharacterSchema.parse(req.body);
      
      const updatedUser = await storage.updateCharacter(req.session.userId!, updates);
      if (!updatedUser) {
        return res.status(404).json({ error: "User not found" });
      }

      const { password: _, ...userWithoutPassword } = updatedUser;
      res.json(userWithoutPassword);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Get nutrition logs
  app.get("/api/nutrition", requireAuth, async (req, res) => {
    try {
      const logs = await storage.getNutritionLogs(req.session.userId!);
      res.json(logs);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Add nutrition log
  app.post("/api/nutrition", requireAuth, async (req, res) => {
    try {
      const data = insertNutritionLogSchema.parse(req.body);
      
      const log = await storage.createNutritionLog({
        ...data,
        userId: req.session.userId!,
      });

      res.json(log);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Get leaderboard
  app.get("/api/leaderboard", async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      
      // Sort by level DESC, then XP DESC, then completed missions DESC
      const leaderboard = users
        .sort((a, b) => {
          if (b.level !== a.level) return b.level - a.level;
          if (b.xp !== a.xp) return b.xp - a.xp;
          return b.completedMissions - a.completedMissions;
        })
        .slice(0, 50) // Top 50
        .map(user => {
          const { password, ...userWithoutPassword } = user;
          return userWithoutPassword;
        });

      res.json(leaderboard);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Get lore content
  app.get("/api/lore", async (req, res) => {
    try {
      const lore = await storage.getLoreContent();
      res.json(lore);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
