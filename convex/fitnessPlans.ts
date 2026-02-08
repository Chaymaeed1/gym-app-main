import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Get featured fitness plans with images
export const getFeaturedPlans = query({
  args: {},
  handler: async (ctx) => {
    const plans = await ctx.db
      .query("fitnessPlans")
      .withIndex("by_featured", (q) => q.eq("featured", true))
      .take(6);

    return await Promise.all(
      plans.map(async (plan) => {
        let imageUrl = null;
        if (plan.imageId) {
          imageUrl = await ctx.storage.getUrl(plan.imageId);
        }

        const exercisesWithImages = await Promise.all(
          plan.exercises.map(async (exercise) => {
            let exerciseImageUrl = null;
            if (exercise.imageId) {
              exerciseImageUrl = await ctx.storage.getUrl(exercise.imageId);
            }
            return { ...exercise, imageUrl: exerciseImageUrl };
          })
        );

        return { ...plan, imageUrl, exercises: exercisesWithImages };
      })
    );
  },
});

// Get all fitness plans with optional filtering
export const getPlans = query({
  args: {
    workoutType: v.optional(v.string()),
    intensity: v.optional(v.string()),
    difficulty: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let plans;
    
    if (args.workoutType) {
      plans = await ctx.db
        .query("fitnessPlans")
        .withIndex("by_type", (q) => q.eq("workoutType", args.workoutType!))
        .collect();
    } else if (args.intensity) {
      plans = await ctx.db
        .query("fitnessPlans")
        .withIndex("by_intensity", (q) => q.eq("intensity", args.intensity!))
        .collect();
    } else if (args.difficulty) {
      plans = await ctx.db
        .query("fitnessPlans")
        .withIndex("by_difficulty", (q) => q.eq("difficulty", args.difficulty!))
        .collect();
    } else {
      plans = await ctx.db.query("fitnessPlans").collect();
    }

    return await Promise.all(
      plans.map(async (plan) => {
        let imageUrl = null;
        if (plan.imageId) {
          imageUrl = await ctx.storage.getUrl(plan.imageId);
        }

        const exercisesWithImages = await Promise.all(
          plan.exercises.map(async (exercise) => {
            let exerciseImageUrl = null;
            if (exercise.imageId) {
              exerciseImageUrl = await ctx.storage.getUrl(exercise.imageId);
            }
            return { ...exercise, imageUrl: exerciseImageUrl };
          })
        );

        return { ...plan, imageUrl, exercises: exercisesWithImages };
      })
    );
  },
});

// Get a specific fitness plan
export const getPlan = query({
  args: { planId: v.id("fitnessPlans") },
  handler: async (ctx, args) => {
    const plan = await ctx.db.get(args.planId);
    if (!plan) return null;

    let imageUrl = null;
    if (plan.imageId) {
      imageUrl = await ctx.storage.getUrl(plan.imageId);
    }

    const exercisesWithImages = await Promise.all(
      plan.exercises.map(async (exercise) => {
        let exerciseImageUrl = null;
        if (exercise.imageId) {
          exerciseImageUrl = await ctx.storage.getUrl(exercise.imageId);
        }
        return { ...exercise, imageUrl: exerciseImageUrl };
      })
    );

    return { ...plan, imageUrl, exercises: exercisesWithImages };
  },
});

// Generate upload URL for plan image
export const generatePlanImageUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

// Generate upload URL for exercise image
export const generateExerciseImageUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

// Create a custom fitness plan
export const createCustomPlan = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be logged in to create a plan");
    }

    return await ctx.db.insert("fitnessPlans", {
      ...args,
      createdBy: userId,
      featured: false,
    });
  },
});

// Save a plan to user's collection
export const savePlan = mutation({
  args: {
    planId: v.id("fitnessPlans"),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be logged in to save a plan");
    }

    return await ctx.db.insert("userPlans", {
      userId,
      planId: args.planId,
      planType: "fitness",
      status: "active",
      startDate: new Date().toISOString().split('T')[0],
    });
  },
});
