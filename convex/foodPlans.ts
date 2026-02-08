import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Get featured food plans with images
export const getFeaturedPlans = query({
  args: {},
  handler: async (ctx) => {
    const plans = await ctx.db
      .query("foodPlans")
      .withIndex("by_featured", (q) => q.eq("featured", true))
      .take(6);

    return await Promise.all(
      plans.map(async (plan) => {
        let imageUrl = null;
        if (plan.imageId) {
          imageUrl = await ctx.storage.getUrl(plan.imageId);
        }

        const mealsWithImages = await Promise.all(
          plan.meals.map(async (meal) => {
            let mealImageUrl = null;
            if (meal.imageId) {
              mealImageUrl = await ctx.storage.getUrl(meal.imageId);
            }
            return { ...meal, imageUrl: mealImageUrl };
          })
        );

        return { ...plan, imageUrl, meals: mealsWithImages };
      })
    );
  },
});

// Get all food plans with optional filtering
export const getPlans = query({
  args: {
    planType: v.optional(v.string()),
    dietaryStyle: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let plans;
    
    if (args.planType) {
      plans = await ctx.db
        .query("foodPlans")
        .withIndex("by_type", (q) => q.eq("planType", args.planType!))
        .collect();
    } else if (args.dietaryStyle) {
      plans = await ctx.db
        .query("foodPlans")
        .withIndex("by_dietary_style", (q) => q.eq("dietaryStyle", args.dietaryStyle!))
        .collect();
    } else {
      plans = await ctx.db.query("foodPlans").collect();
    }

    return await Promise.all(
      plans.map(async (plan) => {
        let imageUrl = null;
        if (plan.imageId) {
          imageUrl = await ctx.storage.getUrl(plan.imageId);
        }

        const mealsWithImages = await Promise.all(
          plan.meals.map(async (meal) => {
            let mealImageUrl = null;
            if (meal.imageId) {
              mealImageUrl = await ctx.storage.getUrl(meal.imageId);
            }
            return { ...meal, imageUrl: mealImageUrl };
          })
        );

        return { ...plan, imageUrl, meals: mealsWithImages };
      })
    );
  },
});

// Get a specific food plan
export const getPlan = query({
  args: { planId: v.id("foodPlans") },
  handler: async (ctx, args) => {
    const plan = await ctx.db.get(args.planId);
    if (!plan) return null;

    let imageUrl = null;
    if (plan.imageId) {
      imageUrl = await ctx.storage.getUrl(plan.imageId);
    }

    const mealsWithImages = await Promise.all(
      plan.meals.map(async (meal) => {
        let mealImageUrl = null;
        if (meal.imageId) {
          mealImageUrl = await ctx.storage.getUrl(meal.imageId);
        }
        return { ...meal, imageUrl: mealImageUrl };
      })
    );

    return { ...plan, imageUrl, meals: mealsWithImages };
  },
});

// Generate upload URL for plan image
export const generatePlanImageUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

// Generate upload URL for meal image
export const generateMealImageUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

// Create a custom food plan
export const createCustomPlan = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be logged in to create a plan");
    }

    return await ctx.db.insert("foodPlans", {
      ...args,
      createdBy: userId,
      featured: false,
    });
  },
});

// Save a food plan to user's collection
export const savePlan = mutation({
  args: {
    planId: v.id("foodPlans"),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be logged in to save a plan");
    }

    return await ctx.db.insert("userPlans", {
      userId,
      planId: args.planId,
      planType: "food",
      status: "active",
      startDate: new Date().toISOString().split('T')[0],
    });
  },
});
