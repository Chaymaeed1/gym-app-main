import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useEffect } from "react";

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
      color: "bg-blue-500",
    },
    {
      title: "Create Nutrition Plan",
      description: "Build a personalized meal plan",
      icon: "🥗",
      action: () => onNavigate("custom-food"),
      color: "bg-green-500",
    },
    {
      title: "Browse Fitness Library",
      description: "Explore pre-made workout plans",
      icon: "📚",
      action: () => onNavigate("fitness-library"),
      color: "bg-purple-500",
    },
    {
      title: "Browse Nutrition Library",
      description: "Discover meal plans and recipes",
      icon: "🍽️",
      action: () => onNavigate("food-library"),
      color: "bg-orange-500",
    },
    ...(isAdmin ? [{
      title: "Admin Dashboard",
      description: "Manage users, plans, and content",
      icon: "👑",
      action: () => onNavigate("admin"),
      color: "bg-red-500",
    }] : []),
  ];

  return (
    <div className="space-y-8">

      <div className="bg-gradient-to-r from-primary to-purple-600 rounded-lg p-8 text-white">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-white/20">
            {profile?.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-white/20 flex items-center justify-center text-white text-2xl">
                👤
              </div>
            )}
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-2">Welcome to Your Fitness Journey</h2>
            <p className="text-xl opacity-90">
              Track your progress, discover new workouts, and achieve your health goals
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickActions.map((action, index) => (
          <button
            key={index}
            onClick={action.action}
            className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-200 text-left group transform hover:-translate-y-1"
          >
            <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
              {action.icon}
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{action.title}</h3>
            <p className="text-gray-600 text-sm">{action.description}</p>
          </button>
        ))}
      </div>

      {/* Active Plans */}
      {userPlans && userPlans.length > 0 && (
        <div className="bg-white rounded-lg p-6 shadow-md">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Your Active Plans</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {userPlans.map((userPlan) => (
              <div
                key={userPlan._id}
                className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => onSelectPlan(userPlan.planDetails, userPlan.planType as "fitness" | "food")}
              >
                <div className="flex items-start space-x-3">
                  {userPlan.planDetails?.imageUrl && (
                    <img
                      src={userPlan.planDetails.imageUrl}
                      alt={(userPlan.planDetails as any)?.title || "Plan"}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{(userPlan.planDetails as any)?.title}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        userPlan.planType === "fitness"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-green-100 text-green-800"
                      }`}>
                        {userPlan.planType}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{(userPlan.planDetails as any)?.description}</p>
                    <p className="text-xs text-gray-500">Started: {userPlan.startDate}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Featured Plans */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Featured Fitness Plans */}
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-900">Featured Workouts</h3>
            <button
              onClick={() => onNavigate("fitness-library")}
              className="text-primary hover:text-blue-800 text-sm font-medium"
            >
              View All →
            </button>
          </div>
          <div className="space-y-3">
            {featuredFitnessPlans?.slice(0, 3).map((plan) => (
              <div
                key={plan._id}
                className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => onSelectPlan(plan, "fitness")}
              >
                <div className="flex items-start space-x-3">
                  {plan.imageUrl && (
                    <img
                      src={plan.imageUrl}
                      alt={plan.title}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{plan.title}</h4>
                      <span className="text-sm text-gray-500">{plan.duration}min</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{plan.description}</p>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        plan.intensity === "high" ? "bg-red-100 text-red-800" :
                        plan.intensity === "medium" ? "bg-yellow-100 text-yellow-800" :
                        "bg-green-100 text-green-800"
                      }`}>
                        {plan.intensity}
                      </span>
                      <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium">
                        {plan.difficulty}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-900">Featured Nutrition</h3>
            <button
              onClick={() => onNavigate("food-library")}
              className="text-green-600 hover:text-green-800 text-sm font-medium"
            >
              View All →
            </button>
          </div>
          <div className="space-y-3">
            {featuredFoodPlans?.slice(0, 3).map((plan) => (
              <div
                key={plan._id}
                className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => onSelectPlan(plan, "food")}
              >
                <div className="flex items-start space-x-3">
                  {plan.imageUrl && (
                    <img
                      src={plan.imageUrl}
                      alt={plan.title}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{plan.title}</h4>
                      <span className="text-sm text-gray-500">{plan.dailyCalories} cal</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{plan.description}</p>
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                        {plan.planType.replace('_', ' ')}
                      </span>
                      {plan.dietaryStyle && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium">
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
        <div className="bg-white rounded-lg p-6 shadow-md">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Progress</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-primary mb-1">
                {progressHistory[0]?.workoutsCompleted || 0}
              </div>
              <div className="text-sm text-gray-600">Workouts This Week</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600 mb-1">
                {progressHistory[0]?.weight || "—"}
              </div>
              <div className="text-sm text-gray-600">Current Weight (lbs)</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-600 mb-1">
                {progressHistory[0]?.caloriesConsumed || "—"}
              </div>
              <div className="text-sm text-gray-600">Calories Today</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
