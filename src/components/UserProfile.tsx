import { useState, useEffect } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import ImageUpload from "./ImageUpload";

interface UserProfileProps {
  onBack: () => void;
}

export default function UserProfile({ onBack }: UserProfileProps) {
  const profile = useQuery(api.userProfiles.getProfile);
  const updateProfile = useMutation(api.userProfiles.updateProfile);
  const trackProgress = useMutation(api.userProfiles.trackProgress);
  const progressHistory = useQuery(api.userProfiles.getProgressHistory, { days: 30 });

  const [profileData, setProfileData] = useState({
    avatarId: "",
    age: "",
    weight: "",
    height: "",
    fitnessLevel: "",
    fitnessGoals: [] as string[],
    dietaryPreferences: [] as string[],
    dietaryRestrictions: [] as string[],
    availableEquipment: [] as string[],
  });

  const [progressData, setProgressData] = useState({
    date: new Date().toISOString().split('T')[0],
    weight: "",
    workoutsCompleted: "",
    caloriesConsumed: "",
    notes: "",
  });

  useEffect(() => {
    if (profile) {
      setProfileData({
        avatarId: profile.avatarId || "",
        age: profile.age?.toString() || "",
        weight: profile.weight?.toString() || "",
        height: profile.height?.toString() || "",
        fitnessLevel: profile.fitnessLevel || "",
        fitnessGoals: profile.fitnessGoals || [],
        dietaryPreferences: profile.dietaryPreferences || [],
        dietaryRestrictions: profile.dietaryRestrictions || [],
        availableEquipment: profile.availableEquipment || [],
      });
    }
  }, [profile]);

  const handleAvatarUploaded = (storageId: string) => {
    setProfileData({ ...profileData, avatarId: storageId });
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateProfile({
        avatarId: (profileData.avatarId as any) || undefined,
        age: profileData.age ? parseInt(profileData.age) : undefined,
        weight: profileData.weight ? parseFloat(profileData.weight) : undefined,
        height: profileData.height ? parseFloat(profileData.height) : undefined,
        fitnessLevel: profileData.fitnessLevel || undefined,
        fitnessGoals: profileData.fitnessGoals.length > 0 ? profileData.fitnessGoals : undefined,
        dietaryPreferences: profileData.dietaryPreferences.length > 0 ? profileData.dietaryPreferences : undefined,
        dietaryRestrictions: profileData.dietaryRestrictions.length > 0 ? profileData.dietaryRestrictions : undefined,
        availableEquipment: profileData.availableEquipment.length > 0 ? profileData.availableEquipment : undefined,
      });
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error("Failed to update profile");
    }
  };

  const handleProgressSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await trackProgress({
        date: progressData.date,
        weight: progressData.weight ? parseFloat(progressData.weight) : undefined,
        workoutsCompleted: progressData.workoutsCompleted ? parseInt(progressData.workoutsCompleted) : undefined,
        caloriesConsumed: progressData.caloriesConsumed ? parseInt(progressData.caloriesConsumed) : undefined,
        notes: progressData.notes || undefined,
      });
      toast.success("Progress tracked successfully!");
      setProgressData({
        date: new Date().toISOString().split('T')[0],
        weight: "",
        workoutsCompleted: "",
        caloriesConsumed: "",
        notes: "",
      });
    } catch (error) {
      toast.error("Failed to track progress");
    }
  };

  const toggleArrayItem = (array: string[], item: string, setter: (arr: string[]) => void) => {
    if (array.includes(item)) {
      setter(array.filter(i => i !== item));
    } else {
      setter([...array, item]);
    }
  };

  const fitnessGoalOptions = ["weight_loss", "muscle_gain", "endurance", "strength", "flexibility", "general_fitness"];
  const dietaryPreferenceOptions = ["vegetarian", "vegan", "pescatarian", "keto", "paleo", "mediterranean"];
  const dietaryRestrictionOptions = ["gluten_free", "dairy_free", "nut_free", "soy_free", "egg_free"];
  const equipmentOptions = ["dumbbells", "barbell", "resistance_bands", "kettlebells", "pull_up_bar", "yoga_mat", "treadmill", "stationary_bike"];

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/50 pb-6">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Your Health Profile</h2>
          <p className="text-sm text-slate-500 font-medium mt-1">Manage your physical traits, preferences, and daily progress logs.</p>
        </div>
        <button
          onClick={onBack}
          className="self-start sm:self-center px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition-all duration-300 flex items-center gap-1.5"
        >
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Dashboard
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Information */}
        <div className="premium-card rounded-2xl p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span className="text-lg">📋</span> Profile Information
          </h3>
          <form onSubmit={handleProfileSubmit} className="space-y-6">
            {/* Avatar Upload */}
            <div className="flex flex-col items-center p-6 bg-slate-50/60 border border-slate-100 rounded-2xl mb-6 relative group cursor-pointer">
              <ImageUpload
                onImageUploaded={handleAvatarUploaded}
                currentImageUrl={profile?.avatarUrl}
                uploadType="avatar"
                className="mb-3"
              >
                <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-white shadow-md hover:scale-105 transition-all duration-300 relative">
                  {profile?.avatarUrl ? (
                    <img
                      src={profile.avatarUrl}
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-200 flex items-center justify-center text-slate-400 text-3xl font-bold">
                      {profile?.name ? profile.name.charAt(0).toUpperCase() : "👤"}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                    <span className="text-white text-xs font-bold uppercase tracking-wider">Change</span>
                  </div>
                </div>
              </ImageUpload>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Click avatar to upload</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Age
                </label>
                <input
                  type="number"
                  value={profileData.age}
                  onChange={(e) => setProfileData({ ...profileData, age: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200"
                  placeholder="25"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Weight (lbs)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={profileData.weight}
                  onChange={(e) => setProfileData({ ...profileData, weight: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200"
                  placeholder="150"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Height (in)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={profileData.height}
                  onChange={(e) => setProfileData({ ...profileData, height: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200"
                  placeholder="68"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Fitness Level
              </label>
              <select
                value={profileData.fitnessLevel}
                onChange={(e) => setProfileData({ ...profileData, fitnessLevel: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200 cursor-pointer font-medium"
              >
                <option value="">Select fitness level</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Fitness Goals
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {fitnessGoalOptions.map((goal) => {
                  const isChecked = profileData.fitnessGoals.includes(goal);
                  return (
                    <label key={goal} className={`flex items-center justify-center px-4 py-3 border rounded-2xl cursor-pointer select-none transition-all duration-300 font-semibold text-xs uppercase tracking-wider text-center ${
                      isChecked
                        ? "bg-primary text-white border-primary shadow-[0_4px_12px_rgba(0,128,128,0.25)]"
                        : "bg-white text-slate-600 border-slate-200/80 hover:bg-slate-50 hover:text-slate-800"
                    }`}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleArrayItem(
                          profileData.fitnessGoals,
                          goal,
                          (goals) => setProfileData({ ...profileData, fitnessGoals: goals })
                        )}
                        className="hidden"
                      />
                      {goal.replace('_', ' ')}
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Dietary Preferences
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {dietaryPreferenceOptions.map((pref) => {
                  const isChecked = profileData.dietaryPreferences.includes(pref);
                  return (
                    <label key={pref} className={`flex items-center justify-center px-4 py-3 border rounded-2xl cursor-pointer select-none transition-all duration-300 font-semibold text-xs uppercase tracking-wider text-center ${
                      isChecked
                        ? "bg-emerald-600 text-white border-emerald-600 shadow-[0_4px_12px_rgba(16,185,129,0.25)]"
                        : "bg-white text-slate-600 border-slate-200/80 hover:bg-slate-50 hover:text-slate-800"
                    }`}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleArrayItem(
                          profileData.dietaryPreferences,
                          pref,
                          (prefs) => setProfileData({ ...profileData, dietaryPreferences: prefs })
                        )}
                        className="hidden"
                      />
                      {pref}
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Dietary Restrictions
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {dietaryRestrictionOptions.map((restriction) => {
                  const isChecked = profileData.dietaryRestrictions.includes(restriction);
                  return (
                    <label key={restriction} className={`flex items-center justify-center px-4 py-3 border rounded-2xl cursor-pointer select-none transition-all duration-300 font-semibold text-xs uppercase tracking-wider text-center ${
                      isChecked
                        ? "bg-red-500 text-white border-red-500 shadow-[0_4px_12px_rgba(239,68,68,0.25)]"
                        : "bg-white text-slate-600 border-slate-200/80 hover:bg-slate-50 hover:text-slate-800"
                    }`}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleArrayItem(
                          profileData.dietaryRestrictions,
                          restriction,
                          (restrictions) => setProfileData({ ...profileData, dietaryRestrictions: restrictions })
                        )}
                        className="hidden"
                      />
                      {restriction.replace('_', ' ')}
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Available Equipment
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {equipmentOptions.map((equipment) => {
                  const isChecked = profileData.availableEquipment.includes(equipment);
                  return (
                    <label key={equipment} className={`flex items-center justify-center px-4 py-3 border rounded-2xl cursor-pointer select-none transition-all duration-300 font-semibold text-xs uppercase tracking-wider text-center ${
                      isChecked
                        ? "bg-purple-600 text-white border-purple-600 shadow-[0_4px_12px_rgba(147,51,234,0.25)]"
                        : "bg-white text-slate-600 border-slate-200/80 hover:bg-slate-50 hover:text-slate-800"
                    }`}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleArrayItem(
                          profileData.availableEquipment,
                          equipment,
                          (equipment) => setProfileData({ ...profileData, availableEquipment: equipment })
                        )}
                        className="hidden"
                      />
                      {equipment.replace('_', ' ')}
                    </label>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="w-full px-4 py-3 bg-gradient-to-r from-primary to-primary-hover text-white rounded-xl hover:shadow-lg hover:shadow-primary/20 transform hover:-translate-y-[1px] transition-all duration-300 font-bold tracking-wide uppercase text-xs"
            >
              Update Profile Details
            </button>
          </form>
        </div>

        {/* Progress Tracking */}
        <div className="space-y-6">
          <div className="premium-card rounded-2xl p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span className="text-lg">📈</span> Track Today's Progress
            </h3>
            <form onSubmit={handleProgressSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Date
                </label>
                <input
                  type="date"
                  value={progressData.date}
                  onChange={(e) => setProgressData({ ...progressData, date: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200 font-medium"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Weight (lbs)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={progressData.weight}
                    onChange={(e) => setProgressData({ ...progressData, weight: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200"
                    placeholder="150.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Workouts Completed
                  </label>
                  <input
                    type="number"
                    value={progressData.workoutsCompleted}
                    onChange={(e) => setProgressData({ ...progressData, workoutsCompleted: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200"
                    placeholder="1"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Calories Consumed
                </label>
                <input
                  type="number"
                  value={progressData.caloriesConsumed}
                  onChange={(e) => setProgressData({ ...progressData, caloriesConsumed: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200"
                  placeholder="2000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Notes
                </label>
                <textarea
                  value={progressData.notes}
                  onChange={(e) => setProgressData({ ...progressData, notes: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-primary focus:bg-white rounded-xl focus:ring-4 focus:ring-primary/10 outline-none transition-all duration-200 resize-none"
                  rows={3}
                  placeholder="How did today go?"
                />
              </div>

              <button
                type="submit"
                className="w-full px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:shadow-lg hover:shadow-emerald-500/20 transform hover:-translate-y-[1px] transition-all duration-300 font-bold tracking-wide uppercase text-xs"
              >
                Track Daily Progress
              </button>
            </form>
          </div>

          {/* Progress History */}
          {progressHistory && progressHistory.length > 0 && (
            <div className="premium-card rounded-2xl p-6">
              <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                <span className="text-lg">📜</span> Progress History
              </h3>
              <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
                {progressHistory.map((entry) => (
                  <div key={entry._id} className="border-l-4 border-primary pl-4 py-1.5 bg-slate-50/40 rounded-r-xl pr-3 border border-slate-100/50">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-bold text-slate-800 text-sm">{entry.date}</span>
                      {entry.weight && (
                        <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">{entry.weight} lbs</span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 space-y-1.5">
                      <div className="flex gap-4">
                        {entry.workoutsCompleted && (
                          <span className="font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100/30">🏋️‍♂️ {entry.workoutsCompleted} Workouts</span>
                        )}
                        {entry.caloriesConsumed && (
                          <span className="font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100/30">🍎 {entry.caloriesConsumed} kcal</span>
                        )}
                      </div>
                      {entry.notes && (
                        <div className="italic text-slate-400 mt-1 pl-1 bg-white border border-slate-100/60 p-2 rounded-lg">"{entry.notes}"</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
