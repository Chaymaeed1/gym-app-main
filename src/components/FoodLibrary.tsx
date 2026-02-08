import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";

interface FoodLibraryProps {
  onSelectPlan: (plan: any) => void;
}

export default function FoodLibrary({ onSelectPlan }: FoodLibraryProps) {
  const [filters, setFilters] = useState({
    planType: "",
    dietaryStyle: "",
  });

  const plans = useQuery(api.foodPlans.getPlans, filters);

  const planTypes = ["weight_loss", "muscle_gain", "maintenance"];
  const dietaryStyles = ["balanced", "vegetarian", "vegan", "keto", "paleo"];

  const clearFilters = () => {
    setFilters({ planType: "", dietaryStyle: "" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Nutrition Plan Library</h2>
        <button
          onClick={clearFilters}
          className="text-green-600 hover:text-green-800 text-sm font-medium"
        >
          Clear Filters
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg p-6 shadow-md">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter Plans</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Plan Type
            </label>
            <select
              value={filters.planType}
              onChange={(e) => setFilters({ ...filters, planType: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">All Types</option>
              {planTypes.map((type) => (
                <option key={type} value={type}>
                  {type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Dietary Style
            </label>
            <select
              value={filters.dietaryStyle}
              onChange={(e) => setFilters({ ...filters, dietaryStyle: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">All Styles</option>
              {dietaryStyles.map((style) => (
                <option key={style} value={style}>
                  {style.charAt(0).toUpperCase() + style.slice(1)}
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
                <span className="text-gray-500">Daily Calories:</span>
                <span className="font-medium">{plan.dailyCalories}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Meals:</span>
                <span className="font-medium">{plan.meals.length}</span>
              </div>
            </div>

            <div className="mb-4">
              <div className="text-sm text-gray-500 mb-2">Macros:</div>
              <div className="flex space-x-2">
                <div className="flex-1 bg-blue-100 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full" 
                    style={{ width: `${plan.macros.protein}%` }}
                  ></div>
                </div>
                <div className="flex-1 bg-green-100 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full" 
                    style={{ width: `${plan.macros.carbs}%` }}
                  ></div>
                </div>
                <div className="flex-1 bg-yellow-100 rounded-full h-2">
                  <div 
                    className="bg-yellow-500 h-2 rounded-full" 
                    style={{ width: `${plan.macros.fat}%` }}
                  ></div>
                </div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>P: {plan.macros.protein}%</span>
                <span>C: {plan.macros.carbs}%</span>
                <span>F: {plan.macros.fat}%</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                {plan.planType.replace('_', ' ')}
              </span>
              {plan.dietaryStyle && (
                <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium">
                  {plan.dietaryStyle}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {plans?.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🥗</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No plans found</h3>
          <p className="text-gray-600">Try adjusting your filters to see more results.</p>
        </div>
      )}
    </div>
  );
}
