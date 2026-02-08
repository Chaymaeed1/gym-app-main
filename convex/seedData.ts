import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const seedFitnessPlans = mutation({
  args: {},
  handler: async (ctx) => {
    // Check if data already exists
    const existingPlans = await ctx.db.query("fitnessPlans").take(1);
    if (existingPlans.length > 0) {
      return "Data already seeded";
    }

    const fitnessPlans = [
      {
        title: "Full Body Strength",
        description: "A comprehensive strength training routine targeting all major muscle groups",
        workoutType: "strength",
        intensity: "high",
        duration: 60,
        difficulty: "intermediate",
        equipment: ["dumbbells", "barbell", "bench"],
        exercises: [
          { name: "Squats", sets: 3, reps: "8-12", restTime: 90, instructions: "Keep your back straight and go down until thighs are parallel to floor" },
          { name: "Bench Press", sets: 3, reps: "8-10", restTime: 120, instructions: "Lower the bar to your chest and press up explosively" },
          { name: "Deadlifts", sets: 3, reps: "6-8", restTime: 180, instructions: "Keep the bar close to your body and drive through your heels" },
          { name: "Pull-ups", sets: 3, reps: "6-10", restTime: 90, instructions: "Pull yourself up until your chin clears the bar" },
        ],
        featured: true,
      },
      {
        title: "HIIT Cardio Blast",
        description: "High-intensity interval training for maximum calorie burn",
        workoutType: "cardio",
        intensity: "high",
        duration: 30,
        difficulty: "intermediate",
        equipment: ["none"],
        exercises: [
          { name: "Burpees", duration: 30, restTime: 10, instructions: "Drop down, jump back, push-up, jump forward, jump up" },
          { name: "Mountain Climbers", duration: 30, restTime: 10, instructions: "Keep your core tight and alternate bringing knees to chest" },
          { name: "Jump Squats", duration: 30, restTime: 10, instructions: "Squat down and explode up into a jump" },
          { name: "High Knees", duration: 30, restTime: 10, instructions: "Run in place bringing knees up to waist level" },
        ],
        featured: true,
      },
      {
        title: "Beginner Yoga Flow",
        description: "Gentle yoga sequence perfect for beginners",
        workoutType: "flexibility",
        intensity: "low",
        duration: 45,
        difficulty: "beginner",
        equipment: ["yoga_mat"],
        exercises: [
          { name: "Child's Pose", duration: 60, instructions: "Kneel and sit back on your heels, stretch arms forward" },
          { name: "Cat-Cow Stretch", sets: 1, reps: "10", instructions: "Alternate between arching and rounding your spine" },
          { name: "Downward Dog", duration: 60, instructions: "Form an inverted V-shape with your body" },
          { name: "Warrior I", duration: 30, instructions: "Step one foot forward into a lunge, raise arms overhead" },
        ],
        featured: true,
      },
      {
        title: "Upper Body Power",
        description: "Focus on building upper body strength and muscle",
        workoutType: "strength",
        intensity: "medium",
        duration: 45,
        difficulty: "intermediate",
        equipment: ["dumbbells", "pull_up_bar"],
        exercises: [
          { name: "Push-ups", sets: 3, reps: "12-15", restTime: 60, instructions: "Keep your body in a straight line from head to heels" },
          { name: "Dumbbell Rows", sets: 3, reps: "10-12", restTime: 90, instructions: "Pull the weight to your chest, squeeze shoulder blades" },
          { name: "Shoulder Press", sets: 3, reps: "8-10", restTime: 90, instructions: "Press weights overhead, keep core engaged" },
          { name: "Bicep Curls", sets: 3, reps: "12-15", restTime: 60, instructions: "Curl weights to shoulders, control the movement" },
        ],
        featured: true,
      },
      {
        title: "Beginner Bodyweight",
        description: "Perfect starter workout requiring no equipment",
        workoutType: "strength",
        intensity: "low",
        duration: 25,
        difficulty: "beginner",
        equipment: ["none"],
        exercises: [
          { name: "Wall Push-ups", sets: 2, reps: "8-10", restTime: 60, instructions: "Stand arm's length from wall, push against it" },
          { name: "Bodyweight Squats", sets: 2, reps: "10-12", restTime: 60, instructions: "Sit back like sitting in a chair" },
          { name: "Modified Plank", sets: 2, duration: 20, restTime: 60, instructions: "Hold plank position on knees" },
          { name: "Marching in Place", sets: 2, duration: 30, restTime: 30, instructions: "Lift knees high while marching" },
        ],
        featured: false,
      },
      {
        title: "Advanced HIIT",
        description: "Intense workout for experienced athletes",
        workoutType: "cardio",
        intensity: "high",
        duration: 40,
        difficulty: "advanced",
        equipment: ["kettlebells", "medicine_ball"],
        exercises: [
          { name: "Kettlebell Swings", sets: 4, reps: "20", restTime: 45, instructions: "Swing kettlebell to shoulder height using hips" },
          { name: "Medicine Ball Slams", sets: 4, reps: "15", restTime: 45, instructions: "Slam ball down with full force" },
          { name: "Burpee Box Jumps", sets: 4, reps: "10", restTime: 60, instructions: "Burpee then jump onto box" },
          { name: "Battle Ropes", sets: 4, duration: 30, restTime: 60, instructions: "Alternate waves with both arms" },
        ],
        featured: false,
      },
    ];

    for (const plan of fitnessPlans) {
      await ctx.db.insert("fitnessPlans", plan);
    }

    return "Fitness plans seeded successfully";
  },
});

export const seedFoodPlans = mutation({
  args: {},
  handler: async (ctx) => {
    // Check if data already exists
    const existingPlans = await ctx.db.query("foodPlans").take(1);
    if (existingPlans.length > 0) {
      return "Data already seeded";
    }

    const foodPlans = [
      {
        title: "Muscle Building Plan",
        description: "High-protein meal plan designed to support muscle growth",
        planType: "muscle_gain",
        dietaryStyle: "balanced",
        dailyCalories: 2800,
        macros: { protein: 35, carbs: 40, fat: 25 },
        meals: [
          {
            name: "Protein Power Breakfast",
            type: "breakfast",
            calories: 650,
            ingredients: ["3 eggs", "2 slices whole grain toast", "1 avocado", "1 cup Greek yogurt"],
            instructions: "Scramble eggs, toast bread, slice avocado, serve with yogurt",
            prepTime: 15,
          },
          {
            name: "Chicken & Rice Bowl",
            type: "lunch",
            calories: 750,
            ingredients: ["6oz grilled chicken", "1 cup brown rice", "mixed vegetables", "olive oil"],
            instructions: "Grill chicken, cook rice, steam vegetables, drizzle with olive oil",
            prepTime: 25,
          },
          {
            name: "Salmon Dinner",
            type: "dinner",
            calories: 800,
            ingredients: ["6oz salmon fillet", "sweet potato", "asparagus", "quinoa"],
            instructions: "Bake salmon, roast sweet potato and asparagus, cook quinoa",
            prepTime: 30,
          },
          {
            name: "Post-Workout Shake",
            type: "snack",
            calories: 400,
            ingredients: ["protein powder", "banana", "almond milk", "peanut butter"],
            instructions: "Blend all ingredients until smooth",
            prepTime: 5,
          },
        ],
        featured: true,
      },
      {
        title: "Weight Loss Plan",
        description: "Balanced, calorie-controlled meals for healthy weight loss",
        planType: "weight_loss",
        dietaryStyle: "balanced",
        dailyCalories: 1800,
        macros: { protein: 30, carbs: 35, fat: 35 },
        meals: [
          {
            name: "Green Smoothie Bowl",
            type: "breakfast",
            calories: 400,
            ingredients: ["spinach", "banana", "berries", "protein powder", "almond milk"],
            instructions: "Blend all ingredients, pour into bowl, top with berries",
            prepTime: 10,
          },
          {
            name: "Mediterranean Salad",
            type: "lunch",
            calories: 550,
            ingredients: ["mixed greens", "grilled chicken", "feta cheese", "olives", "olive oil"],
            instructions: "Combine all ingredients, dress with olive oil and lemon",
            prepTime: 15,
          },
          {
            name: "Zucchini Noodles",
            type: "dinner",
            calories: 450,
            ingredients: ["zucchini", "lean ground turkey", "marinara sauce", "parmesan"],
            instructions: "Spiralize zucchini, cook turkey, combine with sauce",
            prepTime: 20,
          },
          {
            name: "Apple & Almonds",
            type: "snack",
            calories: 200,
            ingredients: ["1 medium apple", "1 oz almonds"],
            instructions: "Slice apple and serve with almonds",
            prepTime: 2,
          },
        ],
        featured: true,
      },
      {
        title: "Keto Meal Plan",
        description: "Low-carb, high-fat meals for ketogenic diet",
        planType: "weight_loss",
        dietaryStyle: "keto",
        dailyCalories: 2000,
        macros: { protein: 25, carbs: 5, fat: 70 },
        meals: [
          {
            name: "Keto Breakfast Bowl",
            type: "breakfast",
            calories: 500,
            ingredients: ["2 eggs", "bacon", "avocado", "cheese", "spinach"],
            instructions: "Scramble eggs with spinach, serve with bacon, avocado, and cheese",
            prepTime: 12,
          },
          {
            name: "Chicken Caesar Salad",
            type: "lunch",
            calories: 600,
            ingredients: ["grilled chicken", "romaine lettuce", "parmesan", "caesar dressing", "bacon bits"],
            instructions: "Toss lettuce with dressing, top with chicken, cheese, and bacon",
            prepTime: 10,
          },
          {
            name: "Steak & Vegetables",
            type: "dinner",
            calories: 700,
            ingredients: ["ribeye steak", "broccoli", "cauliflower", "butter", "garlic"],
            instructions: "Grill steak, sauté vegetables in butter and garlic",
            prepTime: 25,
          },
          {
            name: "Fat Bomb",
            type: "snack",
            calories: 200,
            ingredients: ["coconut oil", "almond butter", "cocoa powder", "stevia"],
            instructions: "Mix ingredients, form into balls, refrigerate",
            prepTime: 5,
          },
        ],
        featured: true,
      },
      {
        title: "Vegan Power Plan",
        description: "Plant-based nutrition for optimal health and energy",
        planType: "maintenance",
        dietaryStyle: "vegan",
        dailyCalories: 2200,
        macros: { protein: 20, carbs: 55, fat: 25 },
        meals: [
          {
            name: "Overnight Oats",
            type: "breakfast",
            calories: 450,
            ingredients: ["oats", "almond milk", "chia seeds", "berries", "maple syrup"],
            instructions: "Mix ingredients, refrigerate overnight, top with berries",
            prepTime: 5,
          },
          {
            name: "Buddha Bowl",
            type: "lunch",
            calories: 600,
            ingredients: ["quinoa", "chickpeas", "roasted vegetables", "tahini", "hemp seeds"],
            instructions: "Combine quinoa and chickpeas, top with vegetables and tahini",
            prepTime: 20,
          },
          {
            name: "Lentil Curry",
            type: "dinner",
            calories: 550,
            ingredients: ["red lentils", "coconut milk", "curry spices", "vegetables", "brown rice"],
            instructions: "Cook lentils with spices and coconut milk, serve over rice",
            prepTime: 30,
          },
          {
            name: "Energy Balls",
            type: "snack",
            calories: 300,
            ingredients: ["dates", "nuts", "coconut", "cacao powder"],
            instructions: "Blend ingredients, form into balls",
            prepTime: 10,
          },
        ],
        featured: false,
      },
    ];

    for (const plan of foodPlans) {
      await ctx.db.insert("foodPlans", plan);
    }

    return "Food plans seeded successfully";
  },
});

export const createFirstAdmin = mutation({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    // Find user by email
    const user = await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("email"), args.email))
      .first();

    if (!user) {
      throw new Error("User not found with that email");
    }

    // Check if user already has a profile
    const existingProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", user._id))
      .first();

    if (existingProfile) {
      // Update existing profile to admin
      await ctx.db.patch(existingProfile._id, { isAdmin: true });
    } else {
      // Create new profile with admin access
      await ctx.db.insert("userProfiles", {
        userId: user._id,
        isAdmin: true,
      });
    }

    return "First admin created successfully";
  },
});
