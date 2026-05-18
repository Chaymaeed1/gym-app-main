import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

interface ExercisePackPageProps {
  onNavigate: (page: string) => void;
}

interface Exercise {
  id: string;
  name: string;
  category: "Chest" | "Back" | "Legs" | "Shoulders/Arms" | "Core";
  muscle: string;
  equipment: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  sets: number;
  reps: string;
  icon: string;
  description: string;
  instructions: string;
}

const exerciseDatabase: Exercise[] = [
  {
    id: "ex1",
    name: "Barbell Bench Press",
    category: "Chest",
    muscle: "Pectorals (Chest)",
    equipment: "Barbell, Flat Bench",
    difficulty: "intermediate",
    sets: 4,
    reps: "8-12",
    icon: "🏋️‍♂️",
    description: "The gold standard of chest training, targeting push strength and building thick chest muscles.",
    instructions: "Lie flat on the bench. Grip the barbell slightly wider than shoulder width. Lower the bar slowly to your mid-chest, then push it back up explosively until your arms are straight."
  },
  {
    id: "ex2",
    name: "Push-Ups",
    category: "Chest",
    muscle: "Pectorals, Triceps",
    equipment: "Bodyweight",
    difficulty: "beginner",
    sets: 3,
    reps: "15-20",
    icon: "🤸‍♂️",
    description: "An essential bodyweight push movement that works the chest, front shoulders, and core core stabilization.",
    instructions: "Get into a plank position with hands slightly wider than shoulders. Keep your body in a straight line. Lower your chest to the floor, then push back up to starting position."
  },
  {
    id: "ex3",
    name: "Incline Dumbbell Flyes",
    category: "Chest",
    muscle: "Upper Pectorals",
    equipment: "Dumbbells, Incline Bench",
    difficulty: "intermediate",
    sets: 3,
    reps: "12-15",
    icon: "👐",
    description: "An isolation movement that stretches and builds the upper chest line and inner pectorals.",
    instructions: "Set bench to a 30-degree incline. Hold dumbbells above chest with elbows slightly bent. Lower the weights in a wide arc until you feel a stretch in your chest, then squeeze them back up."
  },
  {
    id: "ex4",
    name: "Pull-Ups",
    category: "Back",
    muscle: "Lats (Upper Back)",
    equipment: "Pull-Up Bar",
    difficulty: "advanced",
    sets: 4,
    reps: "6-10",
    icon: "🧗",
    description: "The ultimate vertical pull movement for width and vertical back pull strength.",
    instructions: "Grip the bar with palms facing away from you, wider than shoulder-width. Pull your chest up to the bar by driving your elbows down, then slowly lower yourself back down."
  },
  {
    id: "ex5",
    name: "Dumbbell Bent-Over Row",
    category: "Back",
    muscle: "Rhomboids, Mid-Back",
    equipment: "Dumbbells",
    difficulty: "intermediate",
    sets: 4,
    reps: "10-12",
    icon: "🚣",
    description: "A premium rowing pattern that builds back thickness, traps, and lat width.",
    instructions: "Bend at the hips with knees slightly bent. Keep your back flat. Pull the dumbbells towards your lower chest, squeezing your shoulder blades together at the top."
  },
  {
    id: "ex6",
    name: "Barbell Deadlift",
    category: "Back",
    muscle: "Lower Back, Glutes, Hamstrings",
    equipment: "Barbell",
    difficulty: "advanced",
    sets: 3,
    reps: "5-8",
    icon: "🔥",
    description: "A compound, full-body posterior chain movement that builds supreme physical strength and back thickness.",
    instructions: "Stand with feet hip-width apart. Bend at hips and knees, grab the barbell. Keep your spine flat. Lift the bar by extending your hips and knees to stand upright."
  },
  {
    id: "ex7",
    name: "Barbell Back Squats",
    category: "Legs",
    muscle: "Quadriceps, Glutes",
    equipment: "Barbell, Squat Rack",
    difficulty: "intermediate",
    sets: 4,
    reps: "8-12",
    icon: "🦵",
    description: "The king of lower body movements, targeting quad growth and leg power.",
    instructions: "Rest barbell on your upper back. Stand feet shoulder-width apart. Bend knees and sit your hips back to lower down until thighs are parallel to floor, then drive back up."
  },
  {
    id: "ex8",
    name: "Dumbbell Walking Lunges",
    category: "Legs",
    muscle: "Quads, Glutes, Hamstrings",
    equipment: "Dumbbells",
    difficulty: "beginner",
    sets: 3,
    reps: "12-15 steps",
    icon: "🚶‍♂️",
    description: "A functional unilateral leg exercise that improves leg stability, glute activation, and balance.",
    instructions: "Hold dumbbells at your sides. Take a large step forward and bend both knees to 90 degrees. Push off the back foot to step forward into the next lunge."
  },
  {
    id: "ex9",
    name: "Dumbbell Romanian Deadlifts",
    category: "Legs",
    muscle: "Hamstrings, Glutes",
    equipment: "Dumbbells",
    difficulty: "intermediate",
    sets: 4,
    reps: "10-12",
    icon: "🧬",
    description: "A hinging pattern that creates loaded stretching in the hamstrings and lower glutes.",
    instructions: "Stand with dumbbells in front of thighs. Keep back flat and hinge at the hips, pushing glutes backward while sliding the weights down your legs. Drive hips forward to stand."
  },
  {
    id: "ex10",
    name: "Overhead Dumbbell Press",
    category: "Shoulders/Arms",
    muscle: "Deltoids (Shoulders)",
    equipment: "Dumbbells",
    difficulty: "intermediate",
    sets: 4,
    reps: "8-12",
    icon: "📐",
    description: "The ultimate shoulder builder for structural shoulder cap width and pushing power.",
    instructions: "Sit or stand holding dumbbells at shoulder level. Press the weights straight up overhead until your arms are fully locked out, then lower back slowly to chin level."
  },
  {
    id: "ex11",
    name: "Dumbbell Lateral Raises",
    category: "Shoulders/Arms",
    muscle: "Lateral Deltoid",
    equipment: "Dumbbells",
    difficulty: "beginner",
    sets: 4,
    reps: "12-15",
    icon: "🦅",
    description: "An isolation movement that targets the side shoulder to build the sought-after V-taper look.",
    instructions: "Stand tall holding dumbbells at sides. Raise your arms out to the sides in a wide arc with a very slight bend in elbows, until parallel to floor. Lower with control."
  },
  {
    id: "ex12",
    name: "Incline Dumbbell Bicep Curls",
    category: "Shoulders/Arms",
    muscle: "Bicep Brachii",
    equipment: "Dumbbells, Incline Bench",
    difficulty: "beginner",
    sets: 3,
    reps: "10-12",
    icon: "💪",
    description: "Puts the biceps in an extreme stretched position for peak growth and arm definition.",
    instructions: "Sit on incline bench holding dumbbells with arms hanging straight down. Lock your elbows in place, then curl the weights up towards your shoulders."
  },
  {
    id: "ex13",
    name: "Tricep Overhead Extensions",
    category: "Shoulders/Arms",
    muscle: "Tricep Lateral/Long Head",
    equipment: "Dumbbell",
    difficulty: "beginner",
    sets: 3,
    reps: "12-15",
    icon: "🏹",
    description: "Targets the long head of the tricep overhead for massive back-of-the-arm size.",
    instructions: "Hold a single heavy dumbbell with both hands overhead. Keep elbows locked in close to ears. Lower the dumbbell slowly behind your head, then press it back up."
  },
  {
    id: "ex14",
    name: "Plank Hold",
    category: "Core",
    muscle: "Abdominals, Core stabilizers",
    equipment: "Bodyweight",
    difficulty: "beginner",
    sets: 3,
    reps: "45-60 sec",
    icon: "🛹",
    description: "Isometric core holds that build solid, locked core strength and spine protection.",
    instructions: "Rest weight on forearms and toes. Keep body perfectly flat from head to heels. Contract your abdominals and glutes, and hold this rigid position."
  },
  {
    id: "ex15",
    name: "Hanging Knee Raises",
    category: "Core",
    muscle: "Lower Abdominals",
    equipment: "Pull-Up Bar",
    difficulty: "intermediate",
    sets: 3,
    reps: "12-15",
    icon: "🧘‍♂️",
    description: "Excellent movement for lower abdominal development and hip flexor strengthening.",
    instructions: "Hang from pull-up bar. Without swinging, lift your knees up towards your chest by contracting your lower abdominals. Lower back down slowly."
  }
];

export default function ExercisePackPage({ onNavigate }: ExercisePackPageProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [packName, setPackName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createCustomPlan = useMutation(api.fitnessPlans.createCustomPlan);
  const savePlan = useMutation(api.fitnessPlans.savePlan);

  const categories = ["All", "Chest", "Back", "Legs", "Shoulders/Arms", "Core"];

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((x) => x !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const filteredExercises = exerciseDatabase.filter((ex) => {
    const matchesCategory = activeCategory === "All" || ex.category === activeCategory;
    const matchesSearch = ex.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ex.muscle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAssemblePack = async () => {
    if (selectedIds.length === 0) {
      toast.error("Please select at least 1 exercise first!");
      return;
    }
    const finalPackName = packName.trim() || `My Gym Pack (${selectedIds.length} Exercises)`;
    
    setIsSubmitting(true);
    try {
      const selectedExercises = exerciseDatabase.filter((ex) => selectedIds.includes(ex.id));
      
      // Calculate equipment list
      const equipmentSet = new Set<string>();
      selectedExercises.forEach((ex) => {
        ex.equipment.split(", ").forEach((eq) => equipmentSet.add(eq));
      });

      const planId = await createCustomPlan({
        title: finalPackName,
        description: `Custom fitness movement catalog assembled by user. Assembled pack containing: ${selectedExercises.map((e) => e.name).join(", ")}.`,
        workoutType: "strength",
        intensity: "medium",
        duration: selectedExercises.length * 10,
        difficulty: "intermediate",
        equipment: Array.from(equipmentSet),
        exercises: selectedExercises.map((ex) => ({
          name: ex.name,
          sets: ex.sets,
          reps: ex.reps,
          duration: 10,
          restTime: 60,
          instructions: ex.instructions,
        })),
      });

      await savePlan({ planId });
      toast.success("Gym Pack assembled & activated successfully!");
      onNavigate("dashboard");
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || "Failed to create workout pack");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/50 pb-6">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <span>🏋️‍♂️</span> Interactive Exercise Hub
          </h2>
          <p className="text-sm text-slate-500 font-medium mt-1">
            Browse our rich pack of catalog movements, select your exercises, and assemble your active custom workout pack!
          </p>
        </div>
        <button
          onClick={() => onNavigate("dashboard")}
          className="self-start md:self-center px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition-all duration-300 flex items-center gap-1.5"
        >
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Dashboard
        </button>
      </div>

      {/* Search & Category Tabs */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search exercises or target muscles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 border ${
                activeCategory === cat
                  ? "bg-primary text-white border-primary shadow-[0_4px_12px_rgba(0,128,128,0.2)]"
                  : "bg-white text-slate-600 border-slate-200/80 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Exercises */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-24">
        {filteredExercises.map((ex) => {
          const isSelected = selectedIds.includes(ex.id);
          return (
            <div
              key={ex.id}
              onClick={() => toggleSelect(ex.id)}
              className={`premium-card rounded-2xl p-6 text-left group cursor-pointer transition-all duration-300 border-2 relative overflow-hidden select-none ${
                isSelected
                  ? "border-primary bg-primary/5 shadow-[0_8px_30px_rgba(0,128,128,0.1)] scale-[1.01]"
                  : "border-transparent border-slate-100 hover:border-slate-200 hover:-translate-y-1"
              }`}
            >
              {isSelected && (
                <div className="absolute top-0 right-0 bg-primary text-white px-3 py-1.5 rounded-bl-xl text-xs font-bold flex items-center gap-1 shadow-sm">
                  <span>✓</span> SELECTED
                </div>
              )}

              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  {ex.icon}
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 group-hover:text-primary transition-colors pr-12 leading-tight">{ex.name}</h4>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{ex.category}</span>
                </div>
              </div>

              <p className="text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2">{ex.description}</p>

              <div className="space-y-2 border-t border-slate-100/80 pt-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-400">TARGET:</span>
                  <span className="font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">{ex.muscle}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-400">EQUIPMENT:</span>
                  <span className="font-bold text-slate-700">{ex.equipment}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-400">INTENSITY:</span>
                  <span className="font-bold text-primary bg-primary/5 px-2 py-0.5 rounded-md uppercase tracking-wider text-[10px]">{ex.difficulty}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs bg-slate-50/50 p-2.5 rounded-xl border border-slate-100/50">
                <span className="font-bold text-slate-600">Prescribed sets/reps:</span>
                <span className="font-extrabold text-slate-800">{ex.sets} Sets × {ex.reps}</span>
              </div>
            </div>
          );
        })}
      </div>

      {filteredExercises.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🤸‍♂️</div>
          <h3 className="text-lg font-medium text-slate-800 mb-2">No exercises found</h3>
          <p className="text-slate-500">Try matching a different keyword or tab.</p>
        </div>
      )}

      {/* Floating Action/Assemble Bar */}
      {selectedIds.length > 0 && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 w-[90%] max-w-4xl bg-white/95 backdrop-blur-md border border-slate-200/60 shadow-[0_15px_50px_rgba(0,0,0,0.15)] rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 z-50 animate-fade-in-up">
          <div className="flex items-center space-x-3 w-full md:w-auto">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary text-xl font-bold">
              {selectedIds.length}
            </div>
            <div>
              <h5 className="font-bold text-slate-800 text-sm">Assemble Workout Pack</h5>
              <p className="text-xs text-slate-400 font-semibold">{selectedIds.length} movements selected</p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto flex-1 max-w-md">
            <input
              type="text"
              placeholder="Give your Gym Pack a name..."
              value={packName}
              onChange={(e) => setPackName(e.target.value)}
              className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:border-primary text-sm font-medium"
            />
            <button
              onClick={handleAssemblePack}
              disabled={isSubmitting}
              className="px-6 py-2.5 bg-gradient-to-r from-primary to-primary-hover text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md hover:shadow-primary/20 transition-all duration-300 whitespace-nowrap disabled:opacity-50"
            >
              {isSubmitting ? "Assembling..." : "Assemble & Activate"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
