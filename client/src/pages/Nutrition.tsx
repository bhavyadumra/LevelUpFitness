import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChefHat, Droplet, Flame, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { insertNutritionLogSchema, type InsertNutritionLog, type NutritionLog } from "@shared/schema";
import { format } from "date-fns";

export default function Nutrition() {
  const { toast } = useToast();

  const { data: logs = [], isLoading } = useQuery<NutritionLog[]>({
    queryKey: ["/api/nutrition"],
  });

  const form = useForm<InsertNutritionLog>({
    resolver: zodResolver(insertNutritionLogSchema),
    defaultValues: {
      mealType: "breakfast",
      description: "",
      calories: 0,
      waterIntake: 0,
    },
  });

  const addLogMutation = useMutation({
    mutationFn: async (data: InsertNutritionLog) => {
      return apiRequest("POST", "/api/nutrition", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/nutrition"] });
      form.reset();
      toast({ title: "Meal logged!", description: "Keep up the good nutrition habits." });
    },
  });

  const todaysLogs = logs.filter(log => {
    const logDate = new Date(log.loggedAt);
    const today = new Date();
    return logDate.toDateString() === today.toDateString();
  });

  const totalCalories = todaysLogs.reduce((sum, log) => sum + log.calories, 0);
  const totalWater = todaysLogs.reduce((sum, log) => sum + log.waterIntake, 0);

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-heading font-bold mb-2 bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
            NUTRITION TRACKER
          </h1>
          <p className="text-muted-foreground text-lg">Fuel your body for maximum performance</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-md bg-chart-5/10">
                <Flame className="w-5 h-5 text-chart-5" />
              </div>
              <h3 className="font-heading font-semibold">Daily Calories</h3>
            </div>
            <p className="text-3xl font-mono font-bold">{totalCalories}</p>
            <p className="text-sm text-muted-foreground">kcal today</p>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-md bg-chart-4/10">
                <Droplet className="w-5 h-5 text-chart-4" />
              </div>
              <h3 className="font-heading font-semibold">Water Intake</h3>
            </div>
            <p className="text-3xl font-mono font-bold">{totalWater}</p>
            <p className="text-sm text-muted-foreground">ml today</p>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-md bg-chart-3/10">
                <ChefHat className="w-5 h-5 text-chart-3" />
              </div>
              <h3 className="font-heading font-semibold">Meals Logged</h3>
            </div>
            <p className="text-3xl font-mono font-bold">{todaysLogs.length}</p>
            <p className="text-sm text-muted-foreground">meals today</p>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <h2 className="text-xl font-heading font-bold mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-primary" />
              Log Meal
            </h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit((data) => addLogMutation.mutate(data))} className="space-y-4">
                <FormField
                  control={form.control}
                  name="mealType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Meal Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-meal-type">
                            <SelectValue placeholder="Select meal type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="breakfast">Breakfast</SelectItem>
                          <SelectItem value="lunch">Lunch</SelectItem>
                          <SelectItem value="dinner">Dinner</SelectItem>
                          <SelectItem value="snack">Snack</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="What did you eat?" data-testid="input-meal-description" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="calories"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Calories (kcal)</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            type="number" 
                            placeholder="0"
                            onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                            data-testid="input-calories"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="waterIntake"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Water (ml)</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            type="number" 
                            placeholder="0"
                            onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                            data-testid="input-water"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90"
                  disabled={addLogMutation.isPending}
                  data-testid="button-add-meal"
                >
                  {addLogMutation.isPending ? "Adding..." : "Add Meal"}
                </Button>
              </form>
            </Form>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
            <h2 className="text-xl font-heading font-bold mb-4">Today's Meals</h2>
            {isLoading ? (
              <div className="text-center py-8">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
              </div>
            ) : todaysLogs.length > 0 ? (
              <div className="space-y-3">
                {todaysLogs.map((log) => (
                  <div 
                    key={log.id} 
                    className="p-4 rounded-md bg-secondary/20 border border-border"
                    data-testid={`meal-log-${log.id}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium capitalize">{log.mealType}</p>
                        <p className="text-sm text-muted-foreground">{log.description}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {format(new Date(log.loggedAt), "HH:mm")}
                      </span>
                    </div>
                    <div className="flex gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <Flame className="w-3 h-3 text-chart-5" />
                        {log.calories} kcal
                      </span>
                      <span className="flex items-center gap-1">
                        <Droplet className="w-3 h-3 text-chart-4" />
                        {log.waterIntake} ml
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">
                No meals logged today. Start tracking your nutrition!
              </p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
