import { Link, useLocation } from "wouter";
import { Swords, Trophy, User, BookOpen, ChefHat, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";
import type { User as UserType } from "@shared/schema";

interface NavigationProps {
  user: UserType | null;
}

export function Navigation({ user }: NavigationProps) {
  const [location] = useLocation();
  const { toast } = useToast();

  const logoutMutation = useMutation({
    mutationFn: async () => {
      return apiRequest("POST", "/api/logout", {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      window.location.href = "/";
    },
  });

  const navItems = [
    { path: "/dashboard", icon: Swords, label: "Dashboard" },
    { path: "/missions", icon: Trophy, label: "Missions" },
    { path: "/character", icon: User, label: "Character" },
    { path: "/nutrition", icon: ChefHat, label: "Nutrition" },
    { path: "/leaderboard", icon: Trophy, label: "Leaderboard" },
    { path: "/lore", icon: BookOpen, label: "Lore" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-xl border-b border-primary/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3 hover-elevate px-3 py-2 rounded-md transition-colors" data-testid="link-home">
            <Swords className="w-6 h-6 text-primary" />
            <span className="text-xl font-heading font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              SHADOW MONARCH
            </span>
          </Link>

          {user && (
            <div className="flex items-center gap-6">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.path;
                return (
                  <Link key={item.path} href={item.path} data-testid={`link-${item.label.toLowerCase()}`}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`gap-2 ${isActive ? 'bg-primary/10 text-primary' : ''}`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="hidden md:inline">{item.label}</span>
                    </Button>
                  </Link>
                );
              })}
              
              <div className="flex items-center gap-3 pl-3 border-l border-border">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-heading font-semibold">{user.username}</p>
                  <p className="text-xs text-muted-foreground">Level {user.level}</p>
                </div>
                <Badge className="bg-primary/20 text-primary border-primary/30 font-mono" data-testid="badge-level">
                  LVL {user.level}
                </Badge>
                <ThemeToggle />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => logoutMutation.mutate()}
                  data-testid="button-logout"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
