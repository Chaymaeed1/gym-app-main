import { useState, useRef, useEffect } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

interface AiCoachPageProps {
  onNavigate: (page: string) => void;
}

interface Message {
  sender: "user" | "coach";
  text: string;
  timestamp: string;
}

export default function AiCoachPage({ onNavigate }: AiCoachPageProps) {
  const profile = useQuery(api.userProfiles.getProfile);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "coach",
      text: `Hello! I am Coach Pulse, your AI Fitness and Nutrition Companion. I see you are aiming for ${
        profile?.fitnessGoals?.length
          ? profile.fitnessGoals.map((g) => g.replace("_", " ")).join(", ")
          : "better fitness and healthy eating"
      }. How can I assist you today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    { label: "💪 Quick Core Pack", prompt: "Design a 5-minute fast core pack with 3 exercises" },
    { label: "🥗 Post-Workout Meal", prompt: "Suggest a simple high-protein post-workout breakfast plan" },
    { label: "🔥 Boost Deadlift", prompt: "What are the best tips to improve my deadlift form and lift heavier?" },
    { label: "💧 Hydration Rule", prompt: "How much water should I drink based on a heavy exercise routine?" },
    { label: "⚡ Fast Fat Loss", prompt: "Explain the best strategy for healthy weight loss and calorie deficit" },
    { label: "🏋️‍♂️ Hypertrophy Plan", prompt: "How can I maximize my muscle building and bulk correctly?" },
    { label: "🧘‍♂️ Dynamic Warmup", prompt: "Provide a quick full-body active stretching warmup routine" },
    { label: "💤 Faster Recovery", prompt: "What are the absolute best recovery tips for sore muscles?" },
  ];

  const getCoachResponse = (userPrompt: string): string => {
    const prompt = userPrompt.toLowerCase();
    
    // Core workout response
    if (prompt.includes("core") || prompt.includes("abs")) {
      return `Here is a custom **5-Minute Rapid Core Burner Pack** tailored for your level (${profile?.fitnessLevel || "intermediate"}):
      
1. **Plank Hold** - *60 seconds* (Hold rigid spine, squeeze glutes)
2. **Hanging Knee Raises** - *3 Sets × 15 reps* (Focus on lower abdominal activation)
3. **Bicycle Crunches** - *45 seconds* (Rotate fully to drive elbow to opposite knee)

*Rest 30 seconds between movements. You can assemble this pack directly under the 'Exercise Hub' tab!*`;
    }

    // Protein meal response
    if (prompt.includes("protein") || prompt.includes("breakfast") || prompt.includes("meal") || prompt.includes("eat") || prompt.includes("food") || prompt.includes("nutrition")) {
      return `Here is a highly professional **Post-Workout Recovery Breakfast Plan** matching your profile:

* **Main Dish**: 3 scrambled eggs with spinach and a slice of whole-grain toast (approx. 24g Protein)
* **Smoothie**: 1 scoop whey protein, 1 medium banana, 250ml unsweetened almond milk, and 1 tbsp peanut butter (approx. 32g Protein)
* **Hydration**: 500ml water with lemon slices.

*Total Macro Estimate: ~560 kcal | 56g Protein | 42g Carbs | 14g Healthy Fats.*
*Focus on consuming protein within 45-90 minutes post-training to optimize muscle protein synthesis.*`;
    }

    // Deadlift / Squat response
    if (prompt.includes("deadlift") || prompt.includes("squat") || prompt.includes("lift") || prompt.includes("form")) {
      return `To master your compound lifts and break strength plateaus safely, implement these expert cues:

* **Deadlift**:
  1. *Pull the Slack*: Tension your lats and brace your abs before the bar leaves the floor.
  2. *Contact Path*: Keep the bar scraping your shins to prevent strain on your lower back.
* **Squat**:
  1. *Foot Rooting*: Screw your feet outward into the floor to drive knee tracking.
  2. *Hip Hinge First*: Sit backwards slightly before bending knees to load glutes and hamstrings.
  3. *Bracing*: Take a deep breath into your belly and brace as if about to be punched before descending.`;
    }

    // Hydration response
    if (prompt.includes("water") || prompt.includes("drink") || prompt.includes("hydration")) {
      return `Optimal hydration is essential for performance. Based on your profile:
      
* **Base Requirement**: 30-35ml of water per kg of body weight daily (~2.5 to 3 Liters).
* **Workout Addition**: Drink an additional 500ml-750ml for every hour of intense exercise.
* **Pro-Tip**: Add a pinch of sea salt or electrolytes to your intra-workout water to prevent cramping and sustain muscular endurance.
* *Make sure to track your water daily using the interactive 'Hydration Daily Tracker' on your dashboard!*`;
    }

    // Fat loss response
    if (prompt.includes("fat loss") || prompt.includes("weight loss") || prompt.includes("deficit") || prompt.includes("cut") || prompt.includes("slim")) {
      return `For healthy, sustainable **Fat Loss**, follow this 3-pillar scientific approach:

1. **Calculate Deficit**: Consume ~300-500 calories below your Total Daily Energy Expenditure (TDEE). Aim for 0.5kg of weight loss per week.
2. **Prioritize Protein**: Eat ~1.8g to 2.2g of protein per kg of body weight. High protein preserves lean muscle tissue during a deficit and keeps you full.
3. **NEAT & Cardio**: Increase your Non-Exercise Activity Thermogenesis (NEAT) by aiming for 10,000 steps daily. Add 2 sessions of 20-minute LISS (Low-Intensity Steady State) cardio weekly.`;
    }

    // Bulk / Muscle building response
    if (prompt.includes("bulk") || prompt.includes("muscle") || prompt.includes("hypertrophy") || prompt.includes("mass")) {
      return `To maximize **Muscle Hypertrophy (Muscle Building)**, prioritize these key concepts:

1. **Lean Surplus**: Eat a small surplus of ~250-300 calories above maintenance. This provides the energy needed to synthesize new muscle without excessive fat gain.
2. **Progressive Overload**: You must challenge your muscles over time. Increase weights, reps, or improve execution form from week to week.
3. **Training Volume**: Target each muscle group with 10-20 high-quality sets per week, divided into 2-3 sessions.
4. **Optimal Rest**: Sleep 7-9 hours. Muscle grows during rest and sleep, not inside the gym!`;
    }

    // Warmup response
    if (prompt.includes("warmup") || prompt.includes("warm up") || prompt.includes("stretch") || prompt.includes("flexible") || prompt.includes("flexibility")) {
      return `Here is a **5-Minute Dynamic Warmup Routine** to prepare your joints and prevent injury before training:

1. **Arm Circles**: 15 reps forward/backwards (lubricates shoulder joints)
2. **World's Greatest Stretch**: 5 reps per side (stretches thoracic spine, hips, and hamstrings)
3. **Bodyweight Squats**: 10 slow control reps (activates quads, glutes, and knees)
4. **Leg Swings**: 10 reps forward/backward per leg (opens hip flexors)

*Important: Always use dynamic movement before training. Save static stretching (holding stretches for 30s+) for post-workout recovery.*`;
    }

    // Recovery response
    if (prompt.includes("recovery") || prompt.includes("sleep") || prompt.includes("sore") || prompt.includes("rest")) {
      return `To accelerate **Muscle Recovery** and conquer DOMS (Delayed Onset Muscle Soreness):

1. **Sleep Protocol**: Aim for 8 hours of quality sleep. Peak growth hormone release occurs during deep sleep.
2. **Active Recovery**: Do a light 20-minute walk or active mobility session. It increases blood flow to flush out metabolic waste.
3. **Hydration & Electrolytes**: Drink water and consume magnesium-rich foods (bananas, spinach, nuts) to support muscle relaxation.
4. **Protein Intake**: Consume 20-30g of slow-digesting protein (like casein or greek yogurt) before sleeping to support repair throughout the night.`;
    }

    // Default response
    return `That is a great question! As your personal **PulseGym Coach**, I recommend focusing on consistent progression, prioritizing whole foods with high protein density, and logging your daily habits under your profile.

Is there a specific training routine, recovery method, or nutritional meal path you want to break down next?`;
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const newMsgs = [
      ...messages,
      {
        sender: "user" as const,
        text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ];
    setMessages(newMsgs);
    setInputVal("");
    setIsTyping(true);

    setTimeout(() => {
      setMessages([
        ...newMsgs,
        {
          sender: "coach" as const,
          text: getCoachResponse(text),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setIsTyping(false);
    }, 1200);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/50 pb-6">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <span>🤖</span> AI Coach Pulse
          </h2>
          <p className="text-sm text-slate-500 font-medium mt-1">
            Chat with your dedicated AI personal coach. Ask for workouts, custom diet tips, or recovery guidelines!
          </p>
        </div>
        <button
          onClick={() => onNavigate("dashboard")}
          className="self-start sm:self-center px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition-all duration-300 flex items-center gap-1.5"
        >
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Dashboard
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Quick Prompts Panel */}
        <div className="lg:col-span-1 space-y-4">
          <div className="premium-card rounded-2xl p-5 border border-slate-100">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">
              💡 Quick Prompts
            </h3>
            <div className="space-y-2.5">
              {quickPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(p.prompt)}
                  className="w-full text-left p-3 text-xs font-semibold text-slate-600 bg-slate-50 hover:bg-primary/5 hover:text-primary rounded-xl border border-slate-100 hover:border-primary/20 transition-all duration-300 flex flex-col gap-1 shadow-sm hover:shadow"
                >
                  <span className="font-bold text-slate-800">{p.label}</span>
                  <span className="font-medium text-slate-400 line-clamp-1">{p.prompt}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Chat Window */}
        <div className="lg:col-span-3">
          <div className="premium-card rounded-2xl border border-slate-100 flex flex-col h-[520px] overflow-hidden bg-white shadow-xl">
            {/* Coach Title Bar */}
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-xl shadow-inner border border-primary/20">
                  🤖
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">Coach Pulse</h4>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100/30 flex items-center gap-1 w-max">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse"></span> ONLINE
                  </span>
                </div>
              </div>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === "user" ? "justify-end animate-fade-in-up" : "justify-start animate-fade-in-up"}`}
                >
                  <div className={`flex items-end gap-2 max-w-[80%] ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm shadow-sm ${
                      msg.sender === "user" ? "bg-primary text-white font-bold" : "bg-slate-200 text-slate-600"
                    }`}>
                      {msg.sender === "user" ? "👤" : "🤖"}
                    </div>
                    
                    <div className={`rounded-2xl p-4 shadow-sm text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-primary text-white rounded-br-none"
                        : "bg-white text-slate-700 border border-slate-100 rounded-bl-none"
                    }`}>
                      <div className="whitespace-pre-line font-medium">{msg.text}</div>
                      <span className={`block text-[9px] mt-2 font-bold ${
                        msg.sender === "user" ? "text-white/60 text-right" : "text-slate-400"
                      }`}>{msg.timestamp}</span>
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start items-center space-x-2 animate-pulse">
                  <div className="w-8 h-8 rounded-lg bg-slate-200 flex items-center justify-center text-sm">
                    🤖
                  </div>
                  <div className="bg-white border border-slate-100 rounded-2xl rounded-bl-none px-4 py-3 flex items-center space-x-1 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce delay-75"></span>
                    <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce delay-150"></span>
                    <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce delay-300"></span>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Input Bar */}
            <div className="p-4 bg-slate-50 border-t border-slate-100">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(inputVal);
                }}
                className="flex items-center gap-3"
              >
                <input
                  type="text"
                  placeholder="Ask Coach Pulse something..."
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  className="flex-1 px-4 py-2.5 bg-white border border-slate-200 rounded-xl outline-none focus:border-primary text-sm font-medium"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-primary to-primary-hover text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md hover:shadow-primary/20 transition-all duration-300"
                >
                  Send ➔
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
