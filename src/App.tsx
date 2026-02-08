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
    <div className="min-h-screen bg-gray-50">
      <Unauthenticated>
        <div className="min-h-screen flex items-center justify-center bg-[url('https://t3.ftcdn.net/jpg/11/66/38/42/360_F_1166384255_dxV14tEnwY9JEPSiBHAtLfc7XokkxRiL.jpg')] bg-cover bg-no-repeat">
          <div className="w-full max-w-md mx-auto p-8 bg-black/40 rounded-xl">
            <div className="text-center items-center flex flex-col justify-center mb-8">
              <img src={img} className="size-20 p-4 rounded-xl bg-white mb-2" />
              <p className="text-xl text-white font-medium">Your personal fitness and nutrition companion</p>
            </div>
            <SignInForm />
          </div>
        </div>
      </Unauthenticated>

      <Authenticated>
        {isBackendAlive && <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-8">
                <img src={img} className="size-20" />
                <nav className="hidden md:flex space-x-6">
                  <button
                    onClick={() => setCurrentPage("dashboard")}
                    className={`px-3 py-2 rounded-md text-sm font-medium ${
                      currentPage === "dashboard"
                        ? "bg-blue-100 text-primary"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => setCurrentPage("fitness-library")}
                    className={`px-3 py-2 rounded-md text-sm font-medium ${
                      currentPage === "fitness-library"
                        ? "bg-blue-100 text-primary"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Fitness Plans
                  </button>
                  <button
                    onClick={() => setCurrentPage("food-library")}
                    className={`px-3 py-2 rounded-md text-sm font-medium ${
                      currentPage === "food-library"
                        ? "bg-blue-100 text-primary"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Nutrition Plans
                  </button>
                  <button
                    onClick={() => setCurrentPage("profile")}
                    className={`px-3 py-2 rounded-md text-sm font-medium ${
                      currentPage === "profile"
                        ? "bg-blue-100 text-primary"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Profile
                  </button>
                  {isAdmin && (
                    <button
                      onClick={() => setCurrentPage("admin")}
                      className={`px-3 py-2 rounded-md text-sm font-medium ${
                        currentPage === "admin"
                          ? "bg-red-100 text-red-700"
                          : "text-gray-600 hover:text-gray-900"
                      }`}
                    >
                      Admin
                    </button>
                  )}
                </nav>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">
                  Welcome, {loggedInUser?.email?.split('@')[0] || "User"}
                </span>
                <SignOutButton />
              </div>
            </div>
          </div>
        </header>}

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {renderPage()}
        </main>
      </Authenticated>
      <Toaster />
    </div>
  );
}
