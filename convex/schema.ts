import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  userProfiles: defineTable({
    userId: v.id("users"),
    avatarId: v.optional(v.id("_storage")),
    age: v.optional(v.number()),
    weight: v.optional(v.number()),
    height: v.optional(v.number()),
    fitnessLevel: v.optional(v.string()),
    fitnessGoals: v.optional(v.array(v.string())),
    dietaryPreferences: v.optional(v.array(v.string())),
    dietaryRestrictions: v.optional(v.array(v.string())),
    availableEquipment: v.optional(v.array(v.string())),
    role: v.optional(v.string()), // "admin" or "user"
    isAdmin: v.optional(v.boolean()),
  }).index("by_user", ["userId"]).index("by_admin", ["isAdmin"]).index("by_role", ["role"]),

  fitnessPlans: defineTable({
    title: v.string(),
    description: v.string(),
    imageId: v.optional(v.id("_storage")),
    workoutType: v.string(),
    intensity: v.string(),
    duration: v.number(),
    difficulty: v.string(),
    equipment: v.array(v.string()),
    exercises: v.array(v.object({
      name: v.string(),
      imageId: v.optional(v.id("_storage")),
      sets: v.optional(v.number()),
      reps: v.optional(v.string()),
      duration: v.optional(v.number()),
      restTime: v.optional(v.number()),
      instructions: v.optional(v.string()),
    })),
    createdBy: v.optional(v.id("users")),
    featured: v.boolean(),
  })
    .index("by_featured", ["featured"])
    .index("by_type", ["workoutType"])
    .index("by_intensity", ["intensity"])
    .index("by_difficulty", ["difficulty"])
    .index("by_creator", ["createdBy"]),

  foodPlans: defineTable({
    title: v.string(),
    description: v.string(),
    imageId: v.optional(v.id("_storage")),
    planType: v.string(),
    dietaryStyle: v.optional(v.string()),
    dailyCalories: v.number(),
    macros: v.object({
      protein: v.number(),
      carbs: v.number(),
      fat: v.number(),
    }),
    meals: v.array(v.object({
      name: v.string(),
      imageId: v.optional(v.id("_storage")),
      type: v.string(),
      calories: v.number(),
      ingredients: v.array(v.string()),
      instructions: v.string(),
      prepTime: v.number(),
    })),
    createdBy: v.optional(v.id("users")),
    featured: v.boolean(),
  })
    .index("by_featured", ["featured"])
    .index("by_type", ["planType"])
    .index("by_dietary_style", ["dietaryStyle"])
    .index("by_creator", ["createdBy"]),

  userPlans: defineTable({
    userId: v.id("users"),
    planId: v.union(v.id("fitnessPlans"), v.id("foodPlans")),
    planType: v.string(),
    planDetails: v.optional(v.any()),
    status: v.string(),
    startDate: v.string(),
  }).index("by_user", ["userId"]),

  progressHistory: defineTable({
    userId: v.id("users"),
    date: v.string(),
    weight: v.optional(v.number()),
    workoutsCompleted: v.optional(v.number()),
    caloriesConsumed: v.optional(v.number()),
    notes: v.optional(v.string()),
  }).index("by_user_date", ["userId", "date"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
