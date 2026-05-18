import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useEffect, useState } from "react";
import MuscleMapWidget from "./MuscleMapWidget";

interface DashboardProps {
  onNavigate: (page: string) => void;
  onSelectPlan: (plan: any, type: "fitness" | "food") => void;
}

export default function Dashboard({ onNavigate, onSelectPlan }: DashboardProps) {
  const featuredFitnessPlans = useQuery(api.fitnessPlans.getFeaturedPlans);
  const featuredFoodPlans = useQuery(api.foodPlans.getFeaturedPlans);
  const userPlans = useQuery(api.userProfiles.getUserPlans);
  const progressHistory = useQuery(api.userProfiles.getProgressHistory, { days: 7 });
  const profile = useQuery(api.userProfiles.getProfile);
  const isAdmin = useQuery(api.admin.isAdmin);

  const seedFitnessPlans = useMutation(api.seedData.seedFitnessPlans);
  const seedFoodPlans = useMutation(api.seedData.seedFoodPlans);

  const [waterIntake, setWaterIntake] = useState(() => {
    const saved = localStorage.getItem("dashboard_water");
    return saved ? parseInt(saved) : 750;
  });

  const [caloriesBurned, setCaloriesBurned] = useState(() => {
    const saved = localStorage.getItem("dashboard_calories");
    return saved ? parseInt(saved) : 420;
  });

  useEffect(() => {
    localStorage.setItem("dashboard_water", waterIntake.toString());
  }, [waterIntake]);

  useEffect(() => {
    localStorage.setItem("dashboard_calories", caloriesBurned.toString());
  }, [caloriesBurned]);

  const handleAddWater = () => {
    setWaterIntake((prev) => Math.min(prev + 250, 3000));
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(150, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.16);
    } catch (e) {
      console.log("Audio play blocked");
    }
  };

  const handleAddCalories = () => {
    setCaloriesBurned((prev) => Math.min(prev + 100, 1000));
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523.25, audioCtx.currentTime);
      osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.26);
    } catch (e) {
      console.log("Audio play blocked");
    }
  };

  useEffect(() => {
      Promise.all([seedFitnessPlans(), seedFoodPlans()])
        .then(([fitnessResult, foodResult]) => {
          // Handle successful seeding if necessary
          console.log("Seeded Fitness Plans:", fitnessResult);
          console.log("Seeded Food Plans:", foodResult);
        })
        .catch((error) => {
          console.error("Error seeding plans:", error);
        });
  }, []);

  const quickActions = [
    {
      title: "Create Fitness Plan",
      description: "Design a custom workout routine",
      icon: "💪",
      action: () => onNavigate("custom-fitness"),
      color: "bg-gradient-to-br from-blue-400 to-blue-600",
      glowClass: "glow-btn-primary",
    },
    {
      title: "Create Nutrition Plan",
      description: "Build a personalized meal plan",
      icon: "🥗",
      action: () => onNavigate("custom-food"),
      color: "bg-gradient-to-br from-emerald-400 to-emerald-600",
      glowClass: "glow-btn-green",
    },
    {
      title: "Interactive Exercise Hub",
      description: "Assemble custom workout exercise packs",
      icon: "🏋️‍♂️",
      action: () => onNavigate("exercise-hub"),
      color: "bg-gradient-to-br from-teal-400 to-teal-600",
      glowClass: "glow-btn-primary",
    },
    {
      title: "Browse Fitness Library",
      description: "Explore pre-made workout plans",
      icon: "📚",
      action: () => onNavigate("fitness-library"),
      color: "bg-gradient-to-br from-purple-400 to-purple-600",
      glowClass: "glow-btn-purple",
    },
    {
      title: "Browse Nutrition Library",
      description: "Discover meal plans and recipes",
      icon: "🍽️",
      action: () => onNavigate("food-library"),
      color: "bg-gradient-to-br from-orange-400 to-orange-600",
      glowClass: "glow-btn-orange",
    },
    ...(isAdmin ? [{
      title: "Admin Dashboard",
      description: "Manage users, plans, and content",
      icon: "👑",
      action: () => onNavigate("admin"),
      color: "bg-gradient-to-br from-red-400 to-red-600",
      glowClass: "glow-btn-orange",
    }] : []),
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-1">

      <div className="gradient-banner rounded-2xl p-8 text-white shadow-xl animate-fade-in-up relative overflow-hidden">
        {/* Subtle decorative glow circles */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center md:space-x-6 text-center md:text-left gap-4">
          <div className="w-20 h-20 rounded-2xl overflow-hidden border-4 border-white/30 shadow-lg bg-white/10 backdrop-blur-md flex items-center justify-center transform hover:rotate-6 transition-transform duration-300">
            {profile?.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-white text-3xl font-semibold select-none">
                {profile?.name ? profile.name.charAt(0).toUpperCase() : "👤"}
              </div>
            )}
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2 drop-shadow-sm">Welcome to Your Fitness Journey</h2>
            <p className="text-lg md:text-xl text-white/90 font-medium max-w-2xl leading-relaxed">
              Track your progress, discover new workouts, and achieve your health goals
            </p>
          </div>
        </div>
      </div>

      {/* Daily Habits & Ring Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up delay-75">
        {/* Hydration Tracker */}
        <div className="premium-card rounded-2xl p-6 flex items-center justify-between border border-slate-100/80 shadow-md">
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Hydration Daily Tracker</h3>
            <div className="text-2xl font-black text-slate-800">{waterIntake} <span className="text-sm text-slate-400 font-semibold">/ 3000 ml</span></div>
            <p className="text-xs font-semibold text-slate-400">Keep active, drink clean water regularly!</p>
            <button
              onClick={handleAddWater}
              className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-blue-500/20 transform hover:-translate-y-[1px] transition-all duration-300 flex items-center gap-1.5"
            >
              💧 + 250ml Intake
            </button>
          </div>
          {/* Circular Progress Ring */}
          <div className="relative w-24 h-24 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="48" cy="48" r="38" strokeWidth="8" stroke="#f1f5f9" fill="transparent" />
              <circle
                cx="48"
                cy="48"
                r="38"
                strokeWidth="8"
                stroke="#3b82f6"
                fill="transparent"
                strokeDasharray="238.76"
                strokeDashoffset={238.76 - (238.76 * Math.min(waterIntake, 3000)) / 3000}
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            </svg>
            <span className="absolute text-sm font-black text-blue-600">{Math.round((waterIntake / 3000) * 100)}%</span>
          </div>
        </div>

        {/* Active Calories Ring */}
        <div className="premium-card rounded-2xl p-6 flex items-center justify-between border border-slate-100/80 shadow-md">
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Calories</h3>
            <div className="text-2xl font-black text-slate-800">{caloriesBurned} <span className="text-sm text-slate-400 font-semibold">/ 1000 kcal</span></div>
            <p className="text-xs font-semibold text-slate-400">Burn energy, speed up metabolic cycle!</p>
            <button
              onClick={handleAddCalories}
              className="px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-orange-500/20 transform hover:-translate-y-[1px] transition-all duration-300 flex items-center gap-1.5"
            >
              🔥 + 100 kcal
            </button>
          </div>
          {/* Circular Progress Ring */}
          <div className="relative w-24 h-24 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="48" cy="48" r="38" strokeWidth="8" stroke="#f1f5f9" fill="transparent" />
              <circle
                cx="48"
                cy="48"
                r="38"
                strokeWidth="8"
                stroke="#ea580c"
                fill="transparent"
                strokeDasharray="238.76"
                strokeDashoffset={238.76 - (238.76 * Math.min(caloriesBurned, 1000)) / 1000}
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            </svg>
            <span className="absolute text-sm font-black text-orange-600">{Math.round((caloriesBurned / 1000) * 100)}%</span>
          </div>
        </div>

        {/* PulseGym Coach Quick Banner */}
        <div className="premium-card rounded-2xl p-6 border border-slate-100 bg-gradient-to-br from-[#0d9488]/5 to-primary/5 flex flex-col justify-between shadow-md">
          <div>
            <h3 className="text-xs font-bold text-[#0d9488] uppercase tracking-wider flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-emerald-500 animate-ping"></span> AI Coach Active
            </h3>
            <h4 className="font-extrabold text-slate-800 text-base mt-2">Chat with Coach Pulse</h4>
            <p className="text-xs font-semibold text-slate-500 leading-relaxed mt-1">Get custom protein meals, target sets/reps advice instantly!</p>
          </div>
          <button
            onClick={() => onNavigate("ai-coach")}
            className="w-full mt-4 px-4 py-2.5 bg-[#0d9488] hover:bg-[#0f766e] text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-[#0d9488]/20 transition-all duration-300 text-center"
          >
            Launch Coach Chat ➔
          </button>
        </div>
      </div>

      {/* Interactive Muscle Visualizer Map */}
      <MuscleMapWidget onNavigate={onNavigate} />

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in-up delay-100">
        {quickActions.map((action, index) => (
          <button
            key={index}
            onClick={action.action}
            className={`premium-card rounded-2xl p-6 text-left group transition-all duration-300 ${action.glowClass}`}
          >
            <div className={`w-12 h-12 ${action.color} rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-md`}>
              {action.icon}
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-primary transition-colors">{action.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{action.description}</p>
          </button>
        ))}
      </div>

      {/* Active Plans */}
      {userPlans && userPlans.length > 0 && (
        <div className="premium-card rounded-2xl p-6 animate-fade-in-up delay-200">
          <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="text-xl">🔥</span> Your Active Plans
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {userPlans.map((userPlan) => (
              <div
                key={userPlan._id}
                className="border border-slate-100 rounded-xl p-4 hover:bg-slate-50/80 cursor-pointer transition-all duration-300 hover:translate-x-1 hover:border-primary/20"
                onClick={() => onSelectPlan(userPlan.planDetails, userPlan.planType as "fitness" | "food")}
              >
                <div className="flex items-start space-x-3">
                  {userPlan.planDetails?.imageUrl && (
                    <img
                      src={userPlan.planDetails.imageUrl}
                      alt={(userPlan.planDetails as any)?.title || "Plan"}
                      className="w-16 h-16 object-cover rounded-lg shadow-sm"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-slate-800">{(userPlan.planDetails as any)?.title}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                        userPlan.planType === "fitness"
                          ? "bg-blue-50 text-blue-600 border border-blue-100"
                          : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                      }`}>
                        {userPlan.planType}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 mb-2 leading-relaxed">{(userPlan.planDetails as any)?.description}</p>
                    <p className="text-xs text-slate-400">Started: {userPlan.startDate}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Featured Plans */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in-up delay-300">
        {/* Featured Fitness Plans */}
        <div className="premium-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <span className="text-xl">⚡</span> Featured Workouts
            </h3>
            <button
              onClick={() => onNavigate("fitness-library")}
              className="text-primary hover:text-primary-hover text-sm font-semibold flex items-center gap-1 group transition-colors"
            >
              View All <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
          <div className="space-y-4">
            {featuredFitnessPlans?.slice(0, 3).map((plan) => (
              <div
                key={plan._id}
                className="border border-slate-100 rounded-xl p-4 hover:bg-slate-50/80 cursor-pointer transition-all duration-300 hover:translate-x-1 hover:border-blue-100"
                onClick={() => onSelectPlan(plan, "fitness")}
              >
                <div className="flex items-start space-x-3">
                  {plan.imageUrl && (
                    <img
                      src={plan.imageUrl}
                      alt={plan.title}
                      className="w-16 h-16 object-cover rounded-lg shadow-sm"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-slate-800">{plan.title}</h4>
                      <span className="text-sm text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md font-medium">{plan.duration}min</span>
                    </div>
                    <p className="text-sm text-slate-500 mb-2 leading-relaxed">{plan.description}</p>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-0.5 rounded-md text-xs font-semibold uppercase tracking-wider ${
                        plan.intensity === "high" ? "bg-red-50 text-red-600 border border-red-100" :
                        plan.intensity === "medium" ? "bg-amber-50 text-amber-600 border border-amber-100" :
                        "bg-emerald-50 text-emerald-600 border border-emerald-100"
                      }`}>
                        {plan.intensity}
                      </span>
                      <span className="px-2 py-0.5 bg-slate-50 text-slate-600 border border-slate-100 rounded-md text-xs font-semibold uppercase tracking-wider">
                        {plan.difficulty}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Food Plans */}
        <div className="premium-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <span className="text-xl">🥗</span> Featured Nutrition
            </h3>
            <button
              onClick={() => onNavigate("food-library")}
              className="text-emerald-600 hover:text-emerald-700 text-sm font-semibold flex items-center gap-1 group transition-colors"
            >
              View All <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
          <div className="space-y-4">
            {featuredFoodPlans?.slice(0, 3).map((plan) => (
              <div
                key={plan._id}
                className="border border-slate-100 rounded-xl p-4 hover:bg-slate-50/80 cursor-pointer transition-all duration-300 hover:translate-x-1 hover:border-emerald-100"
                onClick={() => onSelectPlan(plan, "food")}
              >
                <div className="flex items-start space-x-3">
                  {plan.imageUrl && (
                    <img
                      src={plan.imageUrl}
                      alt={plan.title}
                      className="w-16 h-16 object-cover rounded-lg shadow-sm"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-slate-800">{plan.title}</h4>
                      <span className="text-sm text-slate-500 bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-md font-semibold">{plan.dailyCalories} cal</span>
                    </div>
                    <p className="text-sm text-slate-500 mb-2 leading-relaxed">{plan.description}</p>
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-600 border border-blue-100 rounded-md text-xs font-semibold uppercase tracking-wider">
                        {plan.planType.replace('_', ' ')}
                      </span>
                      {plan.dietaryStyle && (
                        <span className="px-2 py-0.5 bg-slate-50 text-slate-600 border border-slate-100 rounded-md text-xs font-semibold uppercase tracking-wider">
                          {plan.dietaryStyle}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {progressHistory && progressHistory.length > 0 && (
        <div className="premium-card rounded-2xl p-6 animate-fade-in-up delay-400">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span className="text-xl">📈</span> Recent Progress
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-5 bg-gradient-to-br from-blue-50 to-blue-100/40 border border-blue-100 rounded-2xl transition-all duration-300 hover:scale-[1.02]">
              <div className="text-4xl font-extrabold text-blue-600 mb-1">
                {progressHistory[0]?.workoutsCompleted || 0}
              </div>
              <div className="text-sm font-semibold text-slate-600">Workouts This Week</div>
            </div>
            <div className="text-center p-5 bg-gradient-to-br from-emerald-50 to-emerald-100/40 border border-emerald-100 rounded-2xl transition-all duration-300 hover:scale-[1.02]">
              <div className="text-4xl font-extrabold text-emerald-600 mb-1">
                {progressHistory[0]?.weight || "—"}
              </div>
              <div className="text-sm font-semibold text-slate-600">Current Weight (lbs)</div>
            </div>
            <div className="text-center p-5 bg-gradient-to-br from-purple-50 to-purple-100/40 border border-purple-100 rounded-2xl transition-all duration-300 hover:scale-[1.02]">
              <div className="text-4xl font-extrabold text-purple-600 mb-1">
                {progressHistory[0]?.caloriesConsumed || "—"}
              </div>
              <div className="text-sm font-semibold text-slate-600">Calories Today</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
