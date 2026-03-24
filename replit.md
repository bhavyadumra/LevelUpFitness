# Shadow Monarch Fitness RPG Platform

## Overview

A gamified fitness and self-improvement platform inspired by Solo Leveling, where users become "Shadow Monarchs" who level up by completing real-life fitness, nutrition, and personal development missions. The application combines an immersive dark fantasy RPG aesthetic with practical fitness tracking, featuring XP progression, customizable characters, mission systems, and competitive leaderboards.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript running on Vite for fast development and optimized production builds
- Client-side routing via Wouter (lightweight alternative to React Router)
- Path aliases configured for clean imports (`@/`, `@shared/`, `@assets/`)

**UI Component System**
- Radix UI primitives for accessible, unstyled components
- shadcn/ui component library (New York style variant) with custom theming
- Tailwind CSS for styling with extensive custom color system
- CSS variables for dynamic theming supporting dark/light modes
- Framer Motion for animations and transitions

**State Management**
- TanStack Query (React Query) for server state management with custom query client
- Session-based authentication state
- Local theme preference storage

**Design System**
- Dark mode as default with light mode support
- RPG-inspired color palette: purple gradients (primary), dark backgrounds, status colors for XP/energy/warnings
- Custom typography: Inter (body), Rajdhani/Orbitron (headings), Share Tech Mono (stats/numbers)
- Particle effects and glowing borders for immersive gaming feel
- Responsive breakpoints with mobile-first approach

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for REST API
- Session management using express-session with MemoryStore (development) or connect-pg-simple (production ready)
- Password hashing with bcrypt for secure authentication
- Middleware for authentication guards on protected routes

**API Design Pattern**
- RESTful endpoints organized by resource (`/api/user`, `/api/missions`, `/api/nutrition`, `/api/lore`, `/api/leaderboard`)
- Session-based authentication (no JWT tokens)
- Consistent error handling with descriptive status codes
- Response filtering (passwords removed from user objects)

**Data Models & Business Logic**
- User progression system: levels, XP, stats (strength, agility, endurance, intelligence, stamina)
- Character customization: aura colors, cloaks, weapons unlocked at different levels
- Mission system: daily, weekly, and bonus missions with XP rewards
- Nutrition logging with calorie and water intake tracking
- Lore content for narrative engagement
- Title progression system (Apprentice → Hunter → Shadow Monarch)

### Data Storage

**Database Strategy**
- Drizzle ORM configured for PostgreSQL (via Neon serverless driver)
- Schema defined with type-safe models exported to shared module
- Migration system via drizzle-kit
- In-memory storage implementation (`MemStorage`) for development/testing with production-ready interface (`IStorage`)

**Schema Design**
- `users`: Authentication, progression stats, character customization
- `missions`: Quest system with type-based categorization and completion tracking
- `nutrition_logs`: Meal tracking with timestamps
- `lore_content`: Narrative content organized by chapters
- UUID primary keys with PostgreSQL's `gen_random_uuid()`

### External Dependencies

**UI & Component Libraries**
- @radix-ui/* (20+ primitive components for accessibility)
- framer-motion for animations
- lucide-react for icon system
- cmdk for command palette components
- vaul for drawer components
- recharts for data visualization

**Data & Validation**
- drizzle-orm & drizzle-kit for database management
- @neondatabase/serverless for PostgreSQL connectivity
- zod for runtime type validation
- drizzle-zod for schema-to-validator conversion

**Form Management**
- react-hook-form for form state
- @hookform/resolvers for zod integration

**Utilities**
- date-fns for date manipulation
- clsx & tailwind-merge for className management
- class-variance-authority for component variants
- nanoid for ID generation

**Development Tools**
- @replit/* plugins for Replit-specific development experience
- tsx for TypeScript execution
- esbuild for production builds

**Authentication & Security**
- bcrypt v6 for password hashing
- express-session with configurable stores
- HTTP-only cookies for session management
- CSRF protection via same-site cookie policies