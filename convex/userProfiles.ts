import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Get user profile
export const getProfile = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return null;
    }

    const profile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!profile) {
      return null;
    }

    // Get avatar URL if exists
    let avatarUrl = null;
    if (profile.avatarId) {
      avatarUrl = await ctx.storage.getUrl(profile.avatarId);
    }

    return {
      ...profile,
      avatarUrl,
    };
  },
});

// Update user profile
export const updateProfile = mutation({
  args: {
    avatarId: v.optional(v.id("_storage")),
    age: v.optional(v.number()),
    weight: v.optional(v.number()),
    height: v.optional(v.number()),
    fitnessLevel: v.optional(v.string()),
    fitnessGoals: v.optional(v.array(v.string())),
    dietaryPreferences: v.optional(v.array(v.string())),
    dietaryRestrictions: v.optional(v.array(v.string())),
    availableEquipment: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be logged in to update profile");
    }

    const existingProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (existingProfile) {
      return await ctx.db.patch(existingProfile._id, args);
    } else {
      return await ctx.db.insert("userProfiles", {
        userId,
        ...args,
      });
    }
  },
});

// Generate upload URL for avatar
export const generateAvatarUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

// Get user's plans with details
export const getUserPlans = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return [];
    }

    const userPlans = await ctx.db
      .query("userPlans")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    const plansWithDetails = await Promise.all(
      userPlans.map(async (userPlan) => {
        let planDetails = null;
        let imageUrl = null;

        if (userPlan.planType === "fitness") {
          planDetails = await ctx.db.get(userPlan.planId as any);
          if (planDetails && 'imageId' in planDetails && planDetails.imageId) {
            imageUrl = await ctx.storage.getUrl(planDetails.imageId);
          }
        } else if (userPlan.planType === "food") {
          planDetails = await ctx.db.get(userPlan.planId as any);
          if (planDetails && 'imageId' in planDetails && planDetails.imageId) {
            imageUrl = await ctx.storage.getUrl(planDetails.imageId);
          }
        }

        return {
          ...userPlan,
          planDetails: planDetails ? { ...planDetails, imageUrl } : null,
        };
      })
    );

    return plansWithDetails.filter(plan => plan.planDetails !== null);
  },
});

// Track progress
export const trackProgress = mutation({
  args: {
    date: v.string(),
    weight: v.optional(v.number()),
    workoutsCompleted: v.optional(v.number()),
    caloriesConsumed: v.optional(v.number()),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Must be logged in to track progress");
    }

    // Check if entry already exists for this date
    const existingEntry = await ctx.db
      .query("progressHistory")
      .withIndex("by_user_date", (q) => q.eq("userId", userId).eq("date", args.date))
      .first();

    if (existingEntry) {
      return await ctx.db.patch(existingEntry._id, args);
    } else {
      return await ctx.db.insert("progressHistory", {
        userId,
        ...args,
      });
    }
  },
});

// Get progress history
export const getProgressHistory = query({
  args: { days: v.number() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return [];
    }

    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - args.days);
    const cutoffDateString = cutoffDate.toISOString().split('T')[0];

    return await ctx.db
      .query("progressHistory")
      .withIndex("by_user_date", (q) => q.eq("userId", userId).gte("date", cutoffDateString))
      .order("desc")
      .collect();
  },
});
