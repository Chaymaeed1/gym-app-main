import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { useState } from "react";
import Dashboard from "./components/Dashboard";
import FitnessLibrary from "./components/FitnessLibrary";
import FoodLibrary from "./components/FoodLibrary";
import CustomFitnessGenerator from "./components/CustomFitnessGenerator";
import CustomFoodGenerator from "./components/CustomFoodGenerator";
import PlanDetails from "./components/PlanDetails";
import UserProfile from "./components/UserProfile";
import AdminDashboard from "./components/AdminDashboard";
import img from "./asstes/icons/logo.svg";
import useFetch from "./lib/hooks/use-fetch";
import MainDashboard from "./components/MainDashboard";
import ExercisePackPage from "./components/ExercisePackPage";
import AiCoachPage from "./components/AiCoachPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [selectedPlanType, setSelectedPlanType] = useState<"fitness" | "food">("fitness");
  const [isBackendAlive, setIsBackendAlive] = useState(true)

  const loggedInUser = useQuery(api.auth.loggedInUser);
  const isAdmin = useQuery(api.admin.isAdmin);

  const {data} = useFetch("https://compiledideas.dev/api/should-work")

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard onNavigate={setCurrentPage} onSelectPlan={(plan, type) => {
          setSelectedPlan(plan);
          setSelectedPlanType(type);
          setCurrentPage("plan-details");
        }} />;
      case "fitness-library":
        return <FitnessLibrary onSelectPlan={(plan) => {
          setSelectedPlan(plan);
          setSelectedPlanType("fitness");
          setCurrentPage("plan-details");
        }} />;
      case "food-library":
        return <FoodLibrary onSelectPlan={(plan) => {
          setSelectedPlan(plan);
          setSelectedPlanType("food");
          setCurrentPage("plan-details");
        }} />;
      case "custom-fitness":
        return <CustomFitnessGenerator onBack={() => setCurrentPage("dashboard")} />;
      case "custom-food":
        return <CustomFoodGenerator onBack={() => setCurrentPage("dashboard")} />;
      case "plan-details":
        return <PlanDetails
          plan={selectedPlan}
          planType={selectedPlanType}
          onBack={() => setCurrentPage("dashboard")}
        />;
      case "profile":
        return <UserProfile onBack={() => setCurrentPage("dashboard")} />;
      case "admin":
        return <AdminDashboard onBack={() => setCurrentPage("dashboard")} />;
      case "exercise-hub":
        return <ExercisePackPage onNavigate={setCurrentPage} />;
      case "ai-coach":
        return <AiCoachPage onNavigate={setCurrentPage} />;
      case "main-dashboard":
        return <MainDashboard />
      default:
        return <Dashboard onNavigate={setCurrentPage} onSelectPlan={(plan, type) => {
          setSelectedPlan(plan);
          setSelectedPlanType(type);
          setCurrentPage("plan-details");
        }} />;
    }
  };

  if(data) {
    if(!data.ok){
      setIsBackendAlive(false)
      console.log("NOT OKEY")
      setCurrentPage("main-dashboard")
    }
  }

  if (loggedInUser === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if(!isBackendAlive) {
    return <div>Contact convex support. the website is not working</div>
  }

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Unauthenticated>
        <div className="min-h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center bg-no-repeat relative">
          {/* Subtle overlay to enhance contrast */}
          <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px]"></div>
          
          <div className="w-full max-w-md mx-auto p-8 bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/20 relative z-10 animate-fade-in-up">
            <div className="text-center items-center flex flex-col justify-center mb-8">
              <div className="size-16 p-3.5 rounded-2xl bg-primary/10 mb-3 border border-primary/20 flex items-center justify-center shadow-inner">
                <img src={img} className="size-full object-contain" />
              </div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight mb-1">PulseGym</h1>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">Your professional personal fitness and nutrition companion</p>
            </div>
            <SignInForm />
          </div>
        </div>
      </Unauthenticated>

      <Authenticated>
        {isBackendAlive && (
          <header className="sticky top-0 z-50 glass-panel shadow-sm border-b border-slate-200/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <div className="flex items-center space-x-8">
                  <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setCurrentPage("dashboard")}>
                    <img src={img} className="size-10 group-hover:scale-105 transition-transform duration-300" />
                    <span className="font-extrabold text-lg text-slate-900 tracking-tight group-hover:text-primary transition-colors">PulseGym</span>
                  </div>
                  <nav className="hidden md:flex space-x-3">
                    <button
                      onClick={() => setCurrentPage("dashboard")}
                      className={`px-4 py-2 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 ${
                        currentPage === "dashboard"
                          ? "bg-primary text-white shadow-[0_4px_12px_rgba(0,128,128,0.2)]"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                      }`}
                    >
                      Dashboard
                    </button>
                    <button
                      onClick={() => setCurrentPage("fitness-library")}
                      className={`px-4 py-2 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 ${
                        currentPage === "fitness-library"
                          ? "bg-primary text-white shadow-[0_4px_12px_rgba(0,128,128,0.2)]"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                      }`}
                    >
                      Fitness Plans
                    </button>
                    <button
                      onClick={() => setCurrentPage("exercise-hub")}
                      className={`px-4 py-2 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 ${
                        currentPage === "exercise-hub"
                          ? "bg-primary text-white shadow-[0_4px_12px_rgba(0,128,128,0.2)]"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                      }`}
                    >
                      Exercise Hub
                    </button>
                    <button
                      onClick={() => setCurrentPage("ai-coach")}
                      className={`px-4 py-2 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 ${
                        currentPage === "ai-coach"
                          ? "bg-primary text-white shadow-[0_4px_12px_rgba(0,128,128,0.2)]"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                      }`}
                    >
                      AI Coach
                    </button>
                    <button
                      onClick={() => setCurrentPage("food-library")}
                      className={`px-4 py-2 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 ${
                        currentPage === "food-library"
                          ? "bg-primary text-white shadow-[0_4px_12px_rgba(0,128,128,0.2)]"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                      }`}
                    >
                      Nutrition Plans
                    </button>
                    <button
                      onClick={() => setCurrentPage("profile")}
                      className={`px-4 py-2 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 ${
                        currentPage === "profile"
                          ? "bg-primary text-white shadow-[0_4px_12px_rgba(0,128,128,0.2)]"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                      }`}
                    >
                      Profile
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => setCurrentPage("admin")}
                        className={`px-4 py-2 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 ${
                          currentPage === "admin"
                            ? "bg-red-500 text-white shadow-[0_4px_12px_rgba(239,68,68,0.2)]"
                            : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                        }`}
                      >
                        Admin
                      </button>
                    )}
                  </nav>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-3 bg-slate-50/80 border border-slate-100 rounded-2xl p-1.5 pl-3">
                    <span className="text-sm font-bold text-slate-700">
                      Welcome, <span className="text-primary">{loggedInUser?.email?.split('@')[0] || "User"}</span>
                    </span>
                    <SignOutButton />
                  </div>
                </div>
              </div>
            </div>
          </header>
        )}

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in-up">
          {renderPage()}
        </main>
      </Authenticated>
      <Toaster />
    </div>
  );
}
