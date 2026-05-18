import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

interface MuscleMapWidgetProps {
  onNavigate: (page: string) => void;
}

interface MuscleGroupData {
  name: string;
  emoji: string;
  focusTip: string;
  exercises: { name: string; sets: number; reps: string; instructions: string }[];
  accentColor: string;
  glowClass: string;
}

const muscleGroups: Record<string, MuscleGroupData> = {
  Chest: {
    name: "Chest & Push",
    emoji: "💪",
    focusTip: "Focus on a full deep stretch at the bottom of the movement and squeeze your pectorals tightly at the top lock-out.",
    exercises: [
      { name: "Barbell Bench Press", sets: 4, reps: "8-12", instructions: "Lower slowly to mid-chest, push explosively until arms lock out." },
      { name: "Incline Dumbbell Flyes", sets: 3, reps: "12-15", instructions: "Lower weights in wide arc feel chest stretch, squeeze up." },
      { name: "Push-Ups", sets: 3, reps: "15-20", instructions: "Maintain perfectly straight rigid spine, lower chest to floor." }
    ],
    accentColor: "from-blue-500 to-blue-600",
    glowClass: "shadow-blue-500/10"
  },
  Back: {
    name: "Back & Pull",
    emoji: "🚣",
    focusTip: "Drive downwards with your elbows, not your hands, to maximize lat isolation and pull from a dead-stop to build width.",
    exercises: [
      { name: "Pull-Ups", sets: 4, reps: "6-10", instructions: "Hang, drive elbows down, pull chest to bar, lower with control." },
      { name: "Dumbbell Bent-Over Row", sets: 4, reps: "10-12", instructions: "Hinge hips flat back, pull dumbbell towards lower chest." },
      { name: "Barbell Deadlift", sets: 3, reps: "5-8", instructions: "Feet hip-width, brace core flat spine, drive floor stand tall." }
    ],
    accentColor: "from-purple-500 to-purple-600",
    glowClass: "shadow-purple-500/10"
  },
  Legs: {
    name: "Legs & Posterior",
    emoji: "🦵",
    focusTip: "Screw your feet into the floor to track knees outwards safely. Go below parallel for full quad and glute activation.",
    exercises: [
      { name: "Barbell Back Squats", sets: 4, reps: "8-12", instructions: "Rest bar traps, sit hips back, thighs parallel, drive up." },
      { name: "Dumbbell Romanian Deadlifts", sets: 4, reps: "10-12", instructions: "Hinge hips slide weights down legs stretch hamstrings, drive hips." },
      { name: "Dumbbell Walking Lunges", sets: 3, reps: "12-15 steps", instructions: "Step forward knees 90 degrees, push off back foot step." }
    ],
    accentColor: "from-emerald-500 to-emerald-600",
    glowClass: "shadow-emerald-500/10"
  },
  Shoulders: {
    name: "Shoulders & Arms",
    emoji: "📐",
    focusTip: "Keep your chest high, restrict elbow movement during lateral raises, and avoid excessive momentum.",
    exercises: [
      { name: "Overhead Dumbbell Press", sets: 4, reps: "8-12", instructions: "Hold dumbbells shoulder level, press straight overhead, lower slowly." },
      { name: "Dumbbell Lateral Raises", sets: 4, reps: "12-15", instructions: "Raise arms out wide arc parallel floor, maintain control." },
      { name: "Incline Dumbbell Bicep Curls", sets: 3, reps: "10-12", instructions: "Incline seat, arm hang fully stretched, curl locking elbows." }
    ],
    accentColor: "from-teal-500 to-teal-600",
    glowClass: "shadow-teal-500/10"
  },
  Core: {
    name: "Core & Abs",
    emoji: "🛹",
    focusTip: "Brace your core tight as if anticipating a punch, squeeze your glutes, and avoid arching your lower back.",
    exercises: [
      { name: "Plank Hold", sets: 3, reps: "45-60 sec", instructions: "Forearms and toes, body flat line, squeeze glutes brace tight." },
      { name: "Hanging Knee Raises", sets: 3, reps: "12-15", instructions: "Hang bar, raise knees chest contracting lower abs slowly." }
    ],
    accentColor: "from-orange-500 to-orange-600",
    glowClass: "shadow-orange-500/10"
  }
};

export default function MuscleMapWidget({ onNavigate }: MuscleMapWidgetProps) {
  const [selectedMuscle, setSelectedMuscle] = useState<string>("Chest");
  const [isAssembling, setIsAssembling] = useState(false);

  const createCustomPlan = useMutation(api.fitnessPlans.createCustomPlan);
  const savePlan = useMutation(api.fitnessPlans.savePlan);

  const activeData = muscleGroups[selectedMuscle];

  const handle1ClickAssemble = async () => {
    setIsAssembling(true);
    try {
      const planName = `${activeData.name} Custom Routine`;
      const planId = await createCustomPlan({
        title: planName,
        description: `1-Click dynamic muscle map routine focusing on: ${activeData.name}. Tip: ${activeData.focusTip}`,
        workoutType: "strength",
        intensity: "high",
        duration: activeData.exercises.length * 10,
        difficulty: "intermediate",
        equipment: ["Dumbbells", "Barbell", "Bodyweight"],
        exercises: activeData.exercises.map((ex) => ({
          name: ex.name,
          sets: ex.sets,
          reps: ex.reps,
          duration: 10,
          restTime: 60,
          instructions: ex.instructions,
        })),
      });

      await savePlan({ planId });
      toast.success(`${planName} activated on your dashboard!`);
      onNavigate("dashboard");
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || "Failed to assemble plan");
    } finally {
      setIsAssembling(false);
    }
  };

  return (
    <div className="premium-card rounded-2xl border border-slate-100/80 p-6 shadow-xl animate-fade-in-up">
      <div className="border-b border-slate-200/50 pb-4 mb-6">
        <h3 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
          <span>🗺️</span> Interactive Muscle Visualizer
        </h3>
        <p className="text-xs text-slate-400 font-semibold mt-1">
          Click any muscle zone below to unlock target coaching guidelines and activate targeted workout routines in one click!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Interactive Schematic Diagram */}
        <div className="flex flex-col items-center justify-center p-6 bg-slate-50/50 rounded-2xl border border-slate-100/60 relative">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Stylized Anatomy Map</h4>
          
          <div className="relative w-48 h-64 flex items-center justify-center bg-white/60 backdrop-blur rounded-2xl p-4 shadow-inner border border-slate-200/40">
            {/* SVG stylized human chest/back muscle representation */}
            <svg viewBox="0 0 100 130" className="w-32 h-full opacity-80">
              {/* Head */}
              <circle cx="50" cy="15" r="10" className="fill-slate-300 stroke-white stroke-2" />
              {/* Neck */}
              <rect x="47" y="24" width="6" height="6" className="fill-slate-300" />
              
              {/* Shoulders */}
              <rect
                x="30"
                y="30"
                width="40"
                height="15"
                rx="6"
                onClick={() => setSelectedMuscle("Shoulders")}
                className={`cursor-pointer transition-all duration-300 stroke-white stroke-2 ${
                  selectedMuscle === "Shoulders" ? "fill-teal-500 scale-105 transform origin-center" : "fill-slate-300 hover:fill-teal-300"
                }`}
              />

              {/* Chest */}
              <rect
                x="34"
                y="48"
                width="32"
                height="22"
                rx="4"
                onClick={() => setSelectedMuscle("Chest")}
                className={`cursor-pointer transition-all duration-300 stroke-white stroke-2 ${
                  selectedMuscle === "Chest" ? "fill-blue-500 scale-105 transform origin-center" : "fill-slate-300 hover:fill-blue-300"
                }`}
              />

              {/* Back (placed slightly overlay for simple chest/back toggle option) */}
              <polygon
                points="34,48 66,48 60,82 40,82"
                onClick={() => setSelectedMuscle("Back")}
                className={`cursor-pointer transition-all duration-300 stroke-white stroke-2 ${
                  selectedMuscle === "Back" ? "fill-purple-500 scale-105 transform origin-center" : "fill-slate-300 hover:fill-purple-300"
                }`}
                style={{ display: selectedMuscle === "Back" ? "block" : "none" }}
              />

              {/* Core */}
              <rect
                x="38"
                y="73"
                width="24"
                height="18"
                rx="4"
                onClick={() => setSelectedMuscle("Core")}
                className={`cursor-pointer transition-all duration-300 stroke-white stroke-2 ${
                  selectedMuscle === "Core" ? "fill-orange-500 scale-105 transform origin-center" : "fill-slate-300 hover:fill-orange-300"
                }`}
              />

              {/* Legs */}
              <path
                d="M 33,94 L 46,94 L 42,126 L 30,126 Z"
                onClick={() => setSelectedMuscle("Legs")}
                className={`cursor-pointer transition-all duration-300 stroke-white stroke-2 ${
                  selectedMuscle === "Legs" ? "fill-emerald-500 scale-105 transform origin-center" : "fill-slate-300 hover:fill-emerald-300"
                }`}
              />
              <path
                d="M 54,94 L 67,94 L 70,126 L 58,126 Z"
                onClick={() => setSelectedMuscle("Legs")}
                className={`cursor-pointer transition-all duration-300 stroke-white stroke-2 ${
                  selectedMuscle === "Legs" ? "fill-emerald-500 scale-105 transform origin-center" : "fill-slate-300 hover:fill-emerald-300"
                }`}
              />
            </svg>
          </div>

          {/* Interactive Toggle Badges */}
          <div className="flex flex-wrap justify-center gap-1.5 mt-5">
            {Object.keys(muscleGroups).map((m) => (
              <button
                key={m}
                onClick={() => setSelectedMuscle(m)}
                className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all duration-300 ${
                  selectedMuscle === m
                    ? "bg-slate-800 text-white shadow-sm"
                    : "bg-white text-slate-600 border border-slate-200/60 hover:bg-slate-50"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Muscle Routine Panel */}
        <div className="flex flex-col justify-between h-full space-y-4">
          <div>
            <div className="flex items-center space-x-2.5">
              <span className="text-3xl">{activeData.emoji}</span>
              <div>
                <h4 className="text-lg font-black text-slate-800">{activeData.name} Group</h4>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Muscle Focus</span>
              </div>
            </div>

            {/* Coach focus tip */}
            <div className="mt-3.5 p-3.5 bg-slate-50 border border-slate-100 rounded-xl">
              <span className="text-[10px] font-black text-[#0d9488] uppercase tracking-wider block">🎓 Expert Focus Cue</span>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed mt-1">{activeData.focusTip}</p>
            </div>

            {/* Selected Exercises Preview */}
            <div className="mt-4 space-y-2">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">📋 Workout Pack Preview</span>
              {activeData.exercises.map((ex, i) => (
                <div key={i} className="flex justify-between items-center text-xs p-2 bg-slate-50/50 rounded-lg border border-slate-100/50">
                  <div>
                    <span className="font-extrabold text-slate-800 block">{ex.name}</span>
                    <span className="text-[10px] text-slate-400 font-semibold leading-normal line-clamp-1">{ex.instructions}</span>
                  </div>
                  <span className="text-[10px] font-black text-primary bg-primary/5 px-2 py-1 rounded-md whitespace-nowrap">{ex.sets}s × {ex.reps}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handle1ClickAssemble}
            disabled={isAssembling}
            className={`w-full py-3 bg-gradient-to-r ${activeData.accentColor} text-white font-bold rounded-xl text-xs uppercase tracking-widest shadow-md hover:shadow-lg transition-all duration-300`}
          >
            {isAssembling ? "Assembling Plan..." : `⚡ 1-Click Activate ${activeData.name} Routine`}
          </button>
        </div>
      </div>
    </div>
  );
}
