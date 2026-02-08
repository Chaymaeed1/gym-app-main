import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";

interface FitnessLibraryProps {
  onSelectPlan: (plan: any) => void;
}

export default function FitnessLibrary({ onSelectPlan }: FitnessLibraryProps) {
  const [filters, setFilters] = useState({
    workoutType: "",
    intensity: "",
    difficulty: "",
  });

  const plans = useQuery(api.fitnessPlans.getPlans, filters);

  const workoutTypes = ["strength", "cardio", "flexibility", "sports"];
  const intensities = ["low", "medium", "high"];
  const difficulties = ["beginner", "intermediate", "advanced"];

  const clearFilters = () => {
    setFilters({ workoutType: "", intensity: "", difficulty: "" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Fitness Plan Library</h2>
        <button
          onClick={clearFilters}
          className="text-primary hover:text-blue-800 text-sm font-medium"
        >
          Clear Filters
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg p-6 shadow-md">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter Plans</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Workout Type
            </label>
            <select
              value={filters.workoutType}
              onChange={(e) => setFilters({ ...filters, workoutType: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Types</option>
              {workoutTypes.map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Intensity
            </label>
            <select
              value={filters.intensity}
              onChange={(e) => setFilters({ ...filters, intensity: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Intensities</option>
              {intensities.map((intensity) => (
                <option key={intensity} value={intensity}>
                  {intensity.charAt(0).toUpperCase() + intensity.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Difficulty
            </label>
            <select
              value={filters.difficulty}
              onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Levels</option>
              {difficulties.map((difficulty) => (
                <option key={difficulty} value={difficulty}>
                  {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans?.map((plan) => (
          <div
            key={plan._id}
            className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => onSelectPlan(plan)}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-900">{plan.title}</h3>
              {plan.featured && (
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
                  Featured
                </span>
              )}
            </div>

            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{plan.description}</p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Duration:</span>
                <span className="font-medium">{plan.duration} minutes</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Exercises:</span>
                <span className="font-medium">{plan.exercises.length}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2 mb-4">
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
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                {plan.workoutType}
              </span>
            </div>

            <div className="text-xs text-gray-500">
              Equipment: {plan.equipment.length > 0 ? plan.equipment.join(", ") : "None required"}
            </div>
          </div>
        ))}
      </div>

      {plans?.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🏋️</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No plans found</h3>
          <p className="text-gray-600">Try adjusting your filters to see more results.</p>
        </div>
      )}
    </div>
  );
}
