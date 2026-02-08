import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Helper function to check if user is admin
async function requireAdmin(ctx: any) {
  const userId = await getAuthUserId(ctx);
  if (!userId) {
    throw new Error("Must be logged in");
  }

  const profile = await ctx.db
    .query("userProfiles")
    .withIndex("by_user", (q: any) => q.eq("userId", userId))
    .first();

  if (!profile?.isAdmin && profile?.role !== "admin") {
    throw new Error("Admin access required");
  }

  return userId;
}

// Check if current user is admin
export const isAdmin = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return false;
    }

    const profile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q: any) => q.eq("userId", userId))
      .first();

    return profile?.isAdmin || profile?.role === "admin" || false;
  },
});

// Get all users for admin management
export const getAllUsers = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);

    const users = await ctx.db.query("users").collect();
    const profiles = await ctx.db.query("userProfiles").collect();

    return users.map(user => {
      const profile = profiles.find(p => p.userId === user._id);
      return {
        ...user,
        profile,
        isAdmin: profile?.isAdmin || profile?.role === "admin" || false,
        role: profile?.role || "user",
      };
    });
  },
});

// Make user admin
export const makeUserAdmin = mutation({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);

    const existingProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q: any) => q.eq("userId", args.userId))
      .first();

    if (existingProfile) {
      await ctx.db.patch(existingProfile._id, { 
        isAdmin: true,
        role: "admin"
      });
    } else {
      await ctx.db.insert("userProfiles", {
        userId: args.userId,
        isAdmin: true,
        role: "admin",
      });
    }

    return "User granted admin access";
  },
});

// Remove admin access
export const removeAdminAccess = mutation({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);

    const profile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q: any) => q.eq("userId", args.userId))
      .first();

    if (profile) {
      await ctx.db.patch(profile._id, { 
        isAdmin: false,
        role: "user"
      });
    }

    return "Admin access removed";
  },
});

// Create fitness plan (admin only)
export const createFitnessPlan = mutation({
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
    featured: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const userId = await requireAdmin(ctx);

    const planId = await ctx.db.insert("fitnessPlans", {
      ...args,
      createdBy: userId,
      featured: args.featured || false,
    });

    return planId;
  },
});

// Create food plan (admin only)
export const createFoodPlan = mutation({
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
    featured: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const userId = await requireAdmin(ctx);

    const planId = await ctx.db.insert("foodPlans", {
      ...args,
      createdBy: userId,
      featured: args.featured || false,
    });

    return planId;
  },
});

// Generate upload URL for plan images
export const generatePlanImageUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);
    return await ctx.storage.generateUploadUrl();
  },
});

// Delete user (admin only)
export const deleteUser = mutation({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);

    // Delete user profile
    const profile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q: any) => q.eq("userId", args.userId))
      .first();
    if (profile) {
      await ctx.db.delete(profile._id);
    }

    // Delete user plans
    const userPlans = await ctx.db
      .query("userPlans")
      .withIndex("by_user", (q: any) => q.eq("userId", args.userId))
      .collect();
    for (const plan of userPlans) {
      await ctx.db.delete(plan._id);
    }

    // Delete progress history
    const progressEntries = await ctx.db
      .query("progressHistory")
      .filter((q: any) => q.eq(q.field("userId"), args.userId))
      .collect();
    for (const entry of progressEntries) {
      await ctx.db.delete(entry._id);
    }

    // Delete the user
    await ctx.db.delete(args.userId);

    return "User deleted successfully";
  },
});

// Get all fitness plans for admin
export const getAllFitnessPlans = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);

    const plans = await ctx.db.query("fitnessPlans").collect();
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

// Update fitness plan (admin only)
export const updateFitnessPlan = mutation({
  args: {
    planId: v.id("fitnessPlans"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    imageId: v.optional(v.id("_storage")),
    workoutType: v.optional(v.string()),
    intensity: v.optional(v.string()),
    duration: v.optional(v.number()),
    difficulty: v.optional(v.string()),
    equipment: v.optional(v.array(v.string())),
    exercises: v.optional(v.array(v.object({
      name: v.string(),
      imageId: v.optional(v.id("_storage")),
      sets: v.optional(v.number()),
      reps: v.optional(v.string()),
      duration: v.optional(v.number()),
      restTime: v.optional(v.number()),
      instructions: v.optional(v.string()),
    }))),
    featured: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);

    const { planId, ...updates } = args;
    await ctx.db.patch(planId, updates);

    return "Fitness plan updated successfully";
  },
});

// Delete fitness plan (admin only)
export const deleteFitnessPlan = mutation({
  args: { planId: v.id("fitnessPlans") },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);

    // Delete associated user plans
    const userPlans = await ctx.db
      .query("userPlans")
      .filter((q: any) => q.eq(q.field("planId"), args.planId))
      .collect();
    for (const plan of userPlans) {
      await ctx.db.delete(plan._id);
    }

    await ctx.db.delete(args.planId);
    return "Fitness plan deleted successfully";
  },
});

// Get all food plans for admin
export const getAllFoodPlans = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);

    const plans = await ctx.db.query("foodPlans").collect();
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

// Update food plan (admin only)
export const updateFoodPlan = mutation({
  args: {
    planId: v.id("foodPlans"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    imageId: v.optional(v.id("_storage")),
    planType: v.optional(v.string()),
    dietaryStyle: v.optional(v.string()),
    dailyCalories: v.optional(v.number()),
    macros: v.optional(v.object({
      protein: v.number(),
      carbs: v.number(),
      fat: v.number(),
    })),
    meals: v.optional(v.array(v.object({
      name: v.string(),
      imageId: v.optional(v.id("_storage")),
      type: v.string(),
      calories: v.number(),
      ingredients: v.array(v.string()),
      instructions: v.string(),
      prepTime: v.number(),
    }))),
    featured: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);

    const { planId, ...updates } = args;
    await ctx.db.patch(planId, updates);

    return "Food plan updated successfully";
  },
});

// Delete food plan (admin only)
export const deleteFoodPlan = mutation({
  args: { planId: v.id("foodPlans") },
  handler: async (ctx, args) => {
    await requireAdmin(ctx);

    // Delete associated user plans
    const userPlans = await ctx.db
      .query("userPlans")
      .filter((q: any) => q.eq(q.field("planId"), args.planId))
      .collect();
    for (const plan of userPlans) {
      await ctx.db.delete(plan._id);
    }

    await ctx.db.delete(args.planId);
    return "Food plan deleted successfully";
  },
});

// Get admin dashboard stats
export const getAdminStats = query({
  args: {},
  handler: async (ctx) => {
    await requireAdmin(ctx);

    const [users, fitnessPlans, foodPlans, userPlans, progressEntries] = await Promise.all([
      ctx.db.query("users").collect(),
      ctx.db.query("fitnessPlans").collect(),
      ctx.db.query("foodPlans").collect(),
      ctx.db.query("userPlans").collect(),
      ctx.db.query("progressHistory").collect(),
    ]);

    const admins = await ctx.db
      .query("userProfiles")
      .withIndex("by_admin", (q) => q.eq("isAdmin", true))
      .collect();

    return {
      totalUsers: users.length,
      totalAdmins: admins.length,
      totalFitnessPlans: fitnessPlans.length,
      totalFoodPlans: foodPlans.length,
      totalUserPlans: userPlans.length,
      totalProgressEntries: progressEntries.length,
      featuredFitnessPlans: fitnessPlans.filter(p => p.featured).length,
      featuredFoodPlans: foodPlans.filter(p => p.featured).length,
    };
  },
});
