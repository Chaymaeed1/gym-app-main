import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

interface PlanDetailsProps {
  plan: any;
  planType: "fitness" | "food";
  onBack: () => void;
}

export default function PlanDetails({ plan, planType, onBack }: PlanDetailsProps) {
  const saveFitnessPlan = useMutation(api.fitnessPlans.savePlan);
  const saveFoodPlan = useMutation(api.foodPlans.savePlan);

  const handleSavePlan = async () => {
    try {
      if (planType === "fitness") {
        await saveFitnessPlan({ planId: plan._id });
      } else {
        await saveFoodPlan({ planId: plan._id });
      }
      toast.success("Plan saved to your collection!");
    } catch (error) {
      toast.error("Failed to save plan");
    }
  };

  if (!plan) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">❓</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Plan not found</h3>
        <button
          onClick={onBack}
          className="text-primary hover:text-blue-800 font-medium"
        >
          ← Go back
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800 text-sm font-medium"
        >
          ← Back
        </button>
        <button
          onClick={handleSavePlan}
          className="px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Save to My Plans
        </button>
      </div>

      <div className="bg-white rounded-lg p-8 shadow-md">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{plan.title}</h1>
            <p className="text-lg text-gray-600">{plan.description}</p>
          </div>
          {plan.featured && (
            <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
              Featured
            </span>
          )}
        </div>

        {planType === "fitness" ? (
          <FitnessPlanDetails plan={plan} />
        ) : (
          <FoodPlanDetails plan={plan} />
        )}
      </div>
    </div>
  );
}

function FitnessPlanDetails({ plan }: { plan: any }) {
  return (
    <div className="space-y-6">
      {/* Plan Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary">{plan.duration}</div>
          <div className="text-sm text-gray-600">Minutes</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{plan.exercises.length}</div>
          <div className="text-sm text-gray-600">Exercises</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 text-center">
          <div className={`text-2xl font-bold ${
            plan.intensity === "high" ? "text-red-600" :
            plan.intensity === "medium" ? "text-yellow-600" :
            "text-green-600"
          }`}>
            {plan.intensity.toUpperCase()}
          </div>
          <div className="text-sm text-gray-600">Intensity</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-purple-600">{plan.difficulty.toUpperCase()}</div>
          <div className="text-sm text-gray-600">Level</div>
        </div>
      </div>

      {/* Equipment */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Equipment Needed</h3>
        <div className="flex flex-wrap gap-2">
          {plan.equipment.map((item: string, index: number) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
            >
              {item === "none" ? "No equipment" : item.replace("_", " ")}
            </span>
          ))}
        </div>
      </div>

      {/* Exercises */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Exercises</h3>
        <div className="space-y-4">
          {plan.exercises.map((exercise: any, index: number) => (
            <div key={index} className="border rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-lg font-medium text-gray-900">{exercise.name}</h4>
                <span className="text-sm text-gray-500">#{index + 1}</span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3 text-sm">
                {exercise.sets && (
                  <div>
                    <span className="text-gray-500">Sets:</span>
                    <span className="ml-1 font-medium">{exercise.sets}</span>
                  </div>
                )}
                {exercise.reps && (
                  <div>
                    <span className="text-gray-500">Reps:</span>
                    <span className="ml-1 font-medium">{exercise.reps}</span>
                  </div>
                )}
                {exercise.duration && (
                  <div>
                    <span className="text-gray-500">Duration:</span>
                    <span className="ml-1 font-medium">{exercise.duration}s</span>
                  </div>
                )}
                {exercise.restTime && (
                  <div>
                    <span className="text-gray-500">Rest:</span>
                    <span className="ml-1 font-medium">{exercise.restTime}s</span>
                  </div>
                )}
              </div>

              {exercise.instructions && (
                <div className="text-sm text-gray-600 bg-gray-50 rounded p-3">
                  <strong>Instructions:</strong> {exercise.instructions}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FoodPlanDetails({ plan }: { plan: any }) {
  return (
    <div className="space-y-6">
      {/* Plan Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{plan.dailyCalories}</div>
          <div className="text-sm text-gray-600">Daily Calories</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary">{plan.meals.length}</div>
          <div className="text-sm text-gray-600">Meals</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-purple-600">
            {plan.planType.replace('_', ' ').toUpperCase()}
          </div>
          <div className="text-sm text-gray-600">Goal</div>
        </div>
      </div>

      {/* Macros */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Macronutrient Breakdown</h3>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex space-x-4 mb-3">
            <div className="flex-1 bg-blue-100 rounded-full h-4">
              <div
                className="bg-blue-500 h-4 rounded-full"
                style={{ width: `${plan.macros.protein}%` }}
              ></div>
            </div>
            <div className="flex-1 bg-green-100 rounded-full h-4">
              <div
                className="bg-green-500 h-4 rounded-full"
                style={{ width: `${plan.macros.carbs}%` }}
              ></div>
            </div>
            <div className="flex-1 bg-yellow-100 rounded-full h-4">
              <div
                className="bg-yellow-500 h-4 rounded-full"
                style={{ width: `${plan.macros.fat}%` }}
              ></div>
            </div>
          </div>
          <div className="flex justify-between text-sm">
            <span><span className="inline-block w-3 h-3 bg-blue-500 rounded-full mr-1"></span>Protein: {plan.macros.protein}%</span>
            <span><span className="inline-block w-3 h-3 bg-green-500 rounded-full mr-1"></span>Carbs: {plan.macros.carbs}%</span>
            <span><span className="inline-block w-3 h-3 bg-yellow-500 rounded-full mr-1"></span>Fat: {plan.macros.fat}%</span>
          </div>
        </div>
      </div>

      {/* Dietary Style */}
      {plan.dietaryStyle && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Dietary Style</h3>
          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            {plan.dietaryStyle.charAt(0).toUpperCase() + plan.dietaryStyle.slice(1)}
          </span>
        </div>
      )}

      {/* Meals */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Meal Plan</h3>
        <div className="space-y-4">
          {plan.meals.map((meal: any, index: number) => (
            <div key={index} className="border rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="text-lg font-medium text-gray-900">{meal.name}</h4>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                    <span className="px-2 py-1 bg-gray-100 rounded-full text-xs font-medium">
                      {meal.type.charAt(0).toUpperCase() + meal.type.slice(1)}
                    </span>
                    <span>{meal.calories} calories</span>
                    <span>{meal.prepTime} min prep</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium text-gray-900 mb-2">Ingredients:</h5>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {meal.ingredients.map((ingredient: string, i: number) => (
                      <li key={i} className="flex items-start">
                        <span className="text-gray-400 mr-2">•</span>
                        {ingredient}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="font-medium text-gray-900 mb-2">Instructions:</h5>
                  <p className="text-sm text-gray-600">{meal.instructions}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
