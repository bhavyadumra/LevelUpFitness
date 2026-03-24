import { 
  type User, 
  type InsertUser, 
  type Mission, 
  type InsertMission,
  type NutritionLog,
  type InsertNutritionLog,
  type LoreContent,
  type UpdateCharacter
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;

  // Mission methods
  getMissions(userId: string): Promise<Mission[]>;
  getMission(id: string): Promise<Mission | undefined>;
  createMission(mission: InsertMission): Promise<Mission>;
  completeMission(id: string): Promise<Mission | undefined>;
  resetDailyMissions(userId: string): Promise<void>;
  resetWeeklyMissions(userId: string): Promise<void>;

  // Nutrition methods
  getNutritionLogs(userId: string): Promise<NutritionLog[]>;
  createNutritionLog(log: InsertNutritionLog): Promise<NutritionLog>;

  // Lore methods
  getLoreContent(): Promise<LoreContent[]>;

  // Character methods
  updateCharacter(userId: string, updates: UpdateCharacter): Promise<User | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private missions: Map<string, Mission>;
  private nutritionLogs: Map<string, NutritionLog>;
  private loreContent: Map<string, LoreContent>;

  constructor() {
    this.users = new Map();
    this.missions = new Map();
    this.nutritionLogs = new Map();
    this.loreContent = new Map();
    this.seedLoreContent();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      level: 1,
      xp: 0,
      strength: 10,
      agility: 10,
      endurance: 10,
      intelligence: 10,
      stamina: 10,
      auraColor: 'purple',
      cloak: 'none',
      weapon: 'none',
      title: 'Apprentice',
      completedMissions: 0,
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  // Mission methods
  async getMissions(userId: string): Promise<Mission[]> {
    return Array.from(this.missions.values())
      .filter((mission) => mission.userId === userId)
      .sort((a, b) => {
        // Sort: incomplete first, then by creation date
        if (a.completed !== b.completed) {
          return a.completed ? 1 : -1;
        }
        return b.createdAt.getTime() - a.createdAt.getTime();
      });
  }

  async getMission(id: string): Promise<Mission | undefined> {
    return this.missions.get(id);
  }

  async createMission(insertMission: InsertMission): Promise<Mission> {
    const id = randomUUID();
    const mission: Mission = {
      id,
      userId: insertMission.userId || null,
      title: insertMission.title,
      description: insertMission.description,
      xpReward: insertMission.xpReward,
      type: insertMission.type,
      completed: false,
      createdAt: new Date(),
    };
    this.missions.set(id, mission);
    return mission;
  }

  async completeMission(id: string): Promise<Mission | undefined> {
    const mission = this.missions.get(id);
    if (!mission) return undefined;
    
    const completedMission = { ...mission, completed: true };
    this.missions.set(id, completedMission);
    return completedMission;
  }

  async resetDailyMissions(userId: string): Promise<void> {
    const missions = Array.from(this.missions.values()).filter(
      (m) => m.userId === userId && m.type === "daily"
    );
    
    // Delete old daily missions
    missions.forEach((m) => this.missions.delete(m.id));
    
    // Create fresh daily missions
    const dailyMissions = [
      { title: "Complete 10 Push-ups", description: "Build upper body strength", xpReward: 50 },
      { title: "Drink 2L of Water", description: "Stay hydrated", xpReward: 30 },
      { title: "Meditate for 10 minutes", description: "Train your mind", xpReward: 40 },
      { title: "Walk 5000 Steps", description: "Get your daily movement in", xpReward: 40 },
    ];
    
    for (const mission of dailyMissions) {
      await this.createMission({
        userId,
        type: "daily",
        ...mission,
      });
    }
  }

  async resetWeeklyMissions(userId: string): Promise<void> {
    const missions = Array.from(this.missions.values()).filter(
      (m) => m.userId === userId && m.type === "weekly"
    );
    
    // Delete old weekly missions
    missions.forEach((m) => this.missions.delete(m.id));
    
    // Create fresh weekly missions
    const weeklyMissions = [
      { title: "Complete 100 Push-ups", description: "Weekly strength challenge", xpReward: 200 },
      { title: "Exercise 5 Days This Week", description: "Consistency is key", xpReward: 250 },
      { title: "Hit Protein Goal Daily", description: "Track nutrition all week", xpReward: 180 },
    ];
    
    for (const mission of weeklyMissions) {
      await this.createMission({
        userId,
        type: "weekly",
        ...mission,
      });
    }
  }

  // Nutrition methods
  async getNutritionLogs(userId: string): Promise<NutritionLog[]> {
    return Array.from(this.nutritionLogs.values()).filter(
      (log) => log.userId === userId
    );
  }

  async createNutritionLog(insertLog: InsertNutritionLog): Promise<NutritionLog> {
    const id = randomUUID();
    const log: NutritionLog = {
      id,
      userId: insertLog.userId || null,
      mealType: insertLog.mealType,
      description: insertLog.description,
      calories: insertLog.calories,
      waterIntake: insertLog.waterIntake || 0,
      loggedAt: new Date(),
    };
    this.nutritionLogs.set(id, log);
    return log;
  }

  // Lore methods
  async getLoreContent(): Promise<LoreContent[]> {
    return Array.from(this.loreContent.values()).sort((a, b) => a.chapter - b.chapter);
  }

  // Character methods
  async updateCharacter(userId: string, updates: UpdateCharacter): Promise<User | undefined> {
    const user = this.users.get(userId);
    if (!user) return undefined;

    const updatedUser = { ...user, ...updates };
    this.users.set(userId, updatedUser);
    return updatedUser;
  }

  // Seed initial lore content
  private seedLoreContent() {
    const lore1: LoreContent = {
      id: randomUUID(),
      chapter: 1,
      title: "The Awakening",
      imageUrl: null,
      content: `In a world where strength determines your fate, the weak are left behind. But what if weakness was merely the beginning of an incredible transformation?

The Shadow Monarch's journey began not with power, but with survival. Every warrior starts at the bottom, facing impossible odds, confronting their limitations. Yet within each struggle lies the seed of greatness.

The ancient texts speak of those who transcend their mortal limits—those who embrace the darkness not as an end, but as a path to ultimate power. You stand at the threshold of this transformation.

Your stats may be low now, your level minimal, but every champion was once an apprentice. Every legend began with a single step into the unknown. The system has awakened within you, and with it, the potential for limitless growth.

Remember: The Shadow Monarch was once the weakest. Through discipline, persistence, and an unyielding will, they became unstoppable. Your journey mirrors theirs.`,
    };

    const lore2: LoreContent = {
      id: randomUUID(),
      chapter: 2,
      title: "The Path of Discipline",
      imageUrl: null,
      content: `Power without discipline is chaos. Strength without purpose is meaningless. The true Shadow Monarch understands that every workout, every healthy meal, every completed mission is a step toward transcendence.

The leveling system rewards consistency. XP flows to those who show up, day after day, pushing past comfort zones. Your stats increase not through luck, but through deliberate effort. Strength from lifting, Agility from movement, Endurance from pushing your limits, Intelligence from learning, Stamina from persistence.

Ancient warriors knew this truth: The body and mind must be forged like steel—heated, hammered, cooled, and refined. Each mission completed is another strike of the hammer. Each challenge overcome adds another layer to your armor.

As you progress, you'll unlock new abilities—auras that reflect your power, cloaks that signify your rank, weapons that channel your strength. But these are merely symbols of the internal transformation taking place.

The real power lies not in the external rewards, but in who you're becoming through the process.`,
    };

    const lore3: LoreContent = {
      id: randomUUID(),
      chapter: 3,
      title: "Rise of the Monarch",
      imageUrl: null,
      content: `There comes a moment in every warrior's journey when they realize they've surpassed their former limits. The apprentice becomes the hunter. The hunter becomes the master. The master becomes the monarch.

You'll know this moment when it arrives. The missions that once seemed impossible become routine. The stats that once felt unreachable become your baseline. The leaderboard positions that seemed out of reach fall beneath your rank.

But beware—with great power comes greater challenges. Boss missions will test everything you've learned. Weekly challenges will push you beyond your comfort zone. The path to Shadow Monarch status is not for the faint of heart.

Yet you've already proven you have what it takes. Every login, every mission completed, every nutritious meal logged—these are the actions of someone committed to greatness. The system recognizes dedication. It rewards persistence. It elevates those who refuse to quit.

Stand tall, warrior. Your transformation is already underway. The Shadow Monarch awaits at the summit—and that monarch is you.`,
    };

    this.loreContent.set(lore1.id, lore1);
    this.loreContent.set(lore2.id, lore2);
    this.loreContent.set(lore3.id, lore3);
  }
}

export const storage = new MemStorage();
