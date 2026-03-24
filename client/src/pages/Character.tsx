import { useQuery, useMutation } from "@tanstack/react-query";
import { Sparkles, Crown, Sword } from "lucide-react";
import { CharacterPreview } from "@/components/CharacterPreview";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { User } from "@shared/schema";

const auraUnlocks = [
  { color: "purple", level: 1, name: "Shadow Purple" },
  { color: "blue", level: 5, name: "Azure Frost" },
  { color: "red", level: 10, name: "Crimson Flame" },
  { color: "green", level: 15, name: "Emerald Storm" },
  { color: "gold", level: 20, name: "Golden Monarch" },
];

const cloakUnlocks = [
  { id: "none", level: 1, name: "No Cloak" },
  { id: "shadow", level: 3, name: "Shadow Cloak" },
  { id: "monarch", level: 8, name: "Monarch's Mantle" },
  { id: "sovereign", level: 15, name: "Sovereign's Regalia" },
];

const weaponUnlocks = [
  { id: "none", level: 1, name: "None" },
  { id: "dagger", level: 2, name: "Shadow Dagger" },
  { id: "sword", level: 6, name: "Monarch's Blade" },
  { id: "greatsword", level: 12, name: "Sovereign Greatsword" },
];

export default function Character() {
  const { toast } = useToast();

  const { data: user, isLoading } = useQuery<User>({
    queryKey: ["/api/user"],
  });

  const updateCharacterMutation = useMutation({
    mutationFn: async (update: { auraColor?: string; cloak?: string; weapon?: string }) => {
      return apiRequest("PATCH", "/api/character", update);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      toast({ title: "Character updated!", description: "Your appearance has been changed." });
    },
  });

  if (isLoading || !user) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading character...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-heading font-bold mb-2 bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
            CHARACTER
          </h1>
          <p className="text-muted-foreground text-lg">Customize your Shadow Monarch appearance</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <CharacterPreview user={user} />
          </div>

          <div className="space-y-6">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-heading font-bold">Aura Color</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {auraUnlocks.map((aura) => {
                  const isUnlocked = user.level >= aura.level;
                  const isActive = user.auraColor === aura.color;
                  return (
                    <Button
                      key={aura.color}
                      variant={isActive ? "default" : "outline"}
                      className={`justify-start ${!isUnlocked ? 'opacity-50' : ''}`}
                      disabled={!isUnlocked || updateCharacterMutation.isPending}
                      onClick={() => updateCharacterMutation.mutate({ auraColor: aura.color })}
                      data-testid={`button-aura-${aura.color}`}
                    >
                      <div className="flex items-center gap-2 w-full">
                        <div className={`w-4 h-4 rounded-full bg-${aura.color}-500`} />
                        <div className="flex-1 text-left">
                          <p className="font-medium">{aura.name}</p>
                          <p className="text-xs text-muted-foreground">Level {aura.level}</p>
                        </div>
                      </div>
                    </Button>
                  );
                })}
              </div>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-2 mb-4">
                <Crown className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-heading font-bold">Cloak</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {cloakUnlocks.map((cloak) => {
                  const isUnlocked = user.level >= cloak.level;
                  const isActive = user.cloak === cloak.id;
                  return (
                    <Button
                      key={cloak.id}
                      variant={isActive ? "default" : "outline"}
                      className={`justify-start ${!isUnlocked ? 'opacity-50' : ''}`}
                      disabled={!isUnlocked || updateCharacterMutation.isPending}
                      onClick={() => updateCharacterMutation.mutate({ cloak: cloak.id })}
                      data-testid={`button-cloak-${cloak.id}`}
                    >
                      <div className="text-left w-full">
                        <p className="font-medium">{cloak.name}</p>
                        <p className="text-xs text-muted-foreground">Level {cloak.level}</p>
                      </div>
                    </Button>
                  );
                })}
              </div>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center gap-2 mb-4">
                <Sword className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-heading font-bold">Weapon</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {weaponUnlocks.map((weapon) => {
                  const isUnlocked = user.level >= weapon.level;
                  const isActive = user.weapon === weapon.id;
                  return (
                    <Button
                      key={weapon.id}
                      variant={isActive ? "default" : "outline"}
                      className={`justify-start ${!isUnlocked ? 'opacity-50' : ''}`}
                      disabled={!isUnlocked || updateCharacterMutation.isPending}
                      onClick={() => updateCharacterMutation.mutate({ weapon: weapon.id })}
                      data-testid={`button-weapon-${weapon.id}`}
                    >
                      <div className="text-left w-full">
                        <p className="font-medium">{weapon.name}</p>
                        <p className="text-xs text-muted-foreground">Level {weapon.level}</p>
                      </div>
                    </Button>
                  );
                })}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
