import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

interface CustomFoodGeneratorProps {
  onBack: () => void;
}

export default function CustomFoodGenerator({ onBack }: CustomFoodGeneratorProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    planType: "weight_loss",
    dietaryStyle: "",
    dailyCalories: 2000,
    macros: {
      protein: 30,
      carbs: 40,
      fat: 30,
    },
    meals: [
      {
        name: "",
        type: "breakfast",
        calories: 500,
        ingredients: [""],
        instructions: "",
        prepTime: 15,
      },
    ],
  });

  const createCustomPlan = useMutation(api.foodPlans.createCustomPlan);

  const addMeal = () => {
    setFormData({
      ...formData,
      meals: [
        ...formData.meals,
        {
          name: "",
          type: "lunch",
          calories: 500,
          ingredients: [""],
          instructions: "",
          prepTime: 15,
        },
      ],
    });
  };

  const removeMeal = (index: number) => {
    setFormData({
      ...formData,
      meals: formData.meals.filter((_, i) => i !== index),
    });
  };

  const updateMeal = (index: number, field: string, value: any) => {
    const updatedMeals = [...formData.meals];
    updatedMeals[index] = { ...updatedMeals[index], [field]: value };
    setFormData({ ...formData, meals: updatedMeals });
  };

  const addIngredient = (mealIndex: number) => {
    const updatedMeals = [...formData.meals];
    updatedMeals[mealIndex].ingredients.push("");
    setFormData({ ...formData, meals: updatedMeals });
  };

  const updateIngredient = (mealIndex: number, ingredientIndex: number, value: string) => {
    const updatedMeals = [...formData.meals];
    updatedMeals[mealIndex].ingredients[ingredientIndex] = value;
    setFormData({ ...formData, meals: updatedMeals });
  };

  const removeIngredient = (mealIndex: number, ingredientIndex: number) => {
    const updatedMeals = [...formData.meals];
    updatedMeals[mealIndex].ingredients = updatedMeals[mealIndex].ingredients.filter(
      (_, i) => i !== ingredientIndex
    );
    setFormData({ ...formData, meals: updatedMeals });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (formData.meals.length === 0) {
      toast.error("Please add at least one meal");
      return;
    }

    try {
      await createCustomPlan(formData);
      toast.success("Custom nutrition plan created successfully!");
      onBack();
    } catch (error) {
      toast.error("Failed to create nutrition plan");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Create Custom Nutrition Plan</h2>
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800 text-sm font-medium"
        >
          ← Back to Dashboard
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="bg-white rounded-lg p-6 shadow-md">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Plan Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="e.g., My Weight Loss Plan"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Plan Type
              </label>
              <select
                value={formData.planType}
                onChange={(e) => setFormData({ ...formData, planType: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="weight_loss">Weight Loss</option>
                <option value="muscle_gain">Muscle Gain</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Daily Calories
              </label>
              <input
                type="number"
                value={formData.dailyCalories}
                onChange={(e) => setFormData({ ...formData, dailyCalories: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                min="1000"
                max="5000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dietary Style (Optional)
              </label>
              <select
                value={formData.dietaryStyle}
                onChange={(e) => setFormData({ ...formData, dietaryStyle: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">None</option>
                <option value="balanced">Balanced</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="vegan">Vegan</option>
                <option value="keto">Keto</option>
                <option value="paleo">Paleo</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              rows={3}
              placeholder="Describe your nutrition plan..."
              required
            />
          </div>
        </div>

        {/* Macros */}
        <div className="bg-white rounded-lg p-6 shadow-md">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Macronutrient Distribution</h3>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Protein (%)
              </label>
              <input
                type="number"
                value={formData.macros.protein}
                onChange={(e) => setFormData({
                  ...formData,
                  macros: { ...formData.macros, protein: parseInt(e.target.value) }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                min="10"
                max="50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Carbs (%)
              </label>
              <input
                type="number"
                value={formData.macros.carbs}
                onChange={(e) => setFormData({
                  ...formData,
                  macros: { ...formData.macros, carbs: parseInt(e.target.value) }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                min="10"
                max="70"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fat (%)
              </label>
              <input
                type="number"
                value={formData.macros.fat}
                onChange={(e) => setFormData({
                  ...formData,
                  macros: { ...formData.macros, fat: parseInt(e.target.value) }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                min="10"
                max="50"
              />
            </div>
          </div>
          <div className="mt-2 text-sm text-gray-600">
            Total: {formData.macros.protein + formData.macros.carbs + formData.macros.fat}%
            {formData.macros.protein + formData.macros.carbs + formData.macros.fat !== 100 && (
              <span className="text-red-600 ml-2">Should equal 100%</span>
            )}
          </div>
        </div>

        {/* Meals */}
        <div className="bg-white rounded-lg p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Meals</h3>
            <button
              type="button"
              onClick={addMeal}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              Add Meal
            </button>
          </div>

          <div className="space-y-6">
            {formData.meals.map((meal, mealIndex) => (
              <div key={mealIndex} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-medium text-gray-900">Meal {mealIndex + 1}</h4>
                  {formData.meals.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeMeal(mealIndex)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Meal Name
                    </label>
                    <input
                      type="text"
                      value={meal.name}
                      onChange={(e) => updateMeal(mealIndex, "name", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="e.g., Protein Smoothie"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Meal Type
                    </label>
                    <select
                      value={meal.type}
                      onChange={(e) => updateMeal(mealIndex, "type", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="breakfast">Breakfast</option>
                      <option value="lunch">Lunch</option>
                      <option value="dinner">Dinner</option>
                      <option value="snack">Snack</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Calories
                    </label>
                    <input
                      type="number"
                      value={meal.calories}
                      onChange={(e) => updateMeal(mealIndex, "calories", parseInt(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                      min="50"
                      max="2000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Prep Time (min)
                    </label>
                    <input
                      type="number"
                      value={meal.prepTime}
                      onChange={(e) => updateMeal(mealIndex, "prepTime", parseInt(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                      min="1"
                      max="180"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Ingredients
                    </label>
                    <button
                      type="button"
                      onClick={() => addIngredient(mealIndex)}
                      className="text-green-600 hover:text-green-800 text-sm"
                    >
                      Add Ingredient
                    </button>
                  </div>
                  <div className="space-y-2">
                    {meal.ingredients.map((ingredient, ingredientIndex) => (
                      <div key={ingredientIndex} className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={ingredient}
                          onChange={(e) => updateIngredient(mealIndex, ingredientIndex, e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                          placeholder="e.g., 1 cup spinach"
                        />
                        {meal.ingredients.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeIngredient(mealIndex, ingredientIndex)}
                            className="text-red-600 hover:text-red-800 text-sm"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Instructions
                  </label>
                  <textarea
                    value={meal.instructions}
                    onChange={(e) => updateMeal(mealIndex, "instructions", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    rows={3}
                    placeholder="Cooking instructions..."
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
          >
            Create Nutrition Plan
          </button>
        </div>
      </form>
    </div>
  );
}
