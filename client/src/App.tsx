import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navigation } from "@/components/Navigation";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useUser } from "@/hooks/useUser";
import Home from "@/pages/Home";
import Auth from "@/pages/Auth";
import Dashboard from "@/pages/Dashboard";
import Missions from "@/pages/Missions";
import Character from "@/pages/Character";
import Nutrition from "@/pages/Nutrition";
import Leaderboard from "@/pages/Leaderboard";
import Lore from "@/pages/Lore";
import NotFound from "@/pages/not-found";

function AppContent() {
  const { user } = useUser();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation user={user} />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/auth" component={Auth} />
        <Route path="/dashboard">
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        </Route>
        <Route path="/missions">
          <ProtectedRoute>
            <Missions />
          </ProtectedRoute>
        </Route>
        <Route path="/character">
          <ProtectedRoute>
            <Character />
          </ProtectedRoute>
        </Route>
        <Route path="/nutrition">
          <ProtectedRoute>
            <Nutrition />
          </ProtectedRoute>
        </Route>
        <Route path="/leaderboard">
          <ProtectedRoute>
            <Leaderboard />
          </ProtectedRoute>
        </Route>
        <Route path="/lore">
          <ProtectedRoute>
            <Lore />
          </ProtectedRoute>
        </Route>
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <AppContent />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
