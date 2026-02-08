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
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">User Profile</h2>
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800 text-sm font-medium"
        >
          ← Back to Dashboard
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Information */}
        <div className="bg-white rounded-lg p-6 shadow-md">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Information</h3>
          <form onSubmit={handleProfileSubmit} className="space-y-4">
            {/* Avatar Upload */}
            <div className="flex flex-col items-center mb-6">
              <div className="relative">
                <ImageUpload
                  onImageUploaded={handleAvatarUploaded}
                  currentImageUrl={profile?.avatarUrl}
                  uploadType="avatar"
                  className="mb-2"
                >
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gray-200 hover:border-blue-500 transition-colors">
                    {profile?.avatarUrl ? (
                      <img
                        src={profile.avatarUrl}
                        alt="Avatar"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400 text-2xl">
                        👤
                      </div>
                    )}
                  </div>
                </ImageUpload>
              </div>
              <p className="text-sm text-gray-500 text-center">Click to upload avatar</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Age
                </label>
                <input
                  type="number"
                  value={profileData.age}
                  onChange={(e) => setProfileData({ ...profileData, age: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="25"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Weight (lbs)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={profileData.weight}
                  onChange={(e) => setProfileData({ ...profileData, weight: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="150"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Height (inches)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={profileData.height}
                  onChange={(e) => setProfileData({ ...profileData, height: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="68"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Fitness Level
              </label>
              <select
                value={profileData.fitnessLevel}
                onChange={(e) => setProfileData({ ...profileData, fitnessLevel: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select fitness level</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fitness Goals
              </label>
              <div className="grid grid-cols-2 gap-2">
                {fitnessGoalOptions.map((goal) => (
                  <label key={goal} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={profileData.fitnessGoals.includes(goal)}
                      onChange={() => toggleArrayItem(
                        profileData.fitnessGoals,
                        goal,
                        (goals) => setProfileData({ ...profileData, fitnessGoals: goals })
                      )}
                      className="mr-2"
                    />
                    <span className="text-sm">{goal.replace('_', ' ')}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dietary Preferences
              </label>
              <div className="grid grid-cols-2 gap-2">
                {dietaryPreferenceOptions.map((pref) => (
                  <label key={pref} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={profileData.dietaryPreferences.includes(pref)}
                      onChange={() => toggleArrayItem(
                        profileData.dietaryPreferences,
                        pref,
                        (prefs) => setProfileData({ ...profileData, dietaryPreferences: prefs })
                      )}
                      className="mr-2"
                    />
                    <span className="text-sm">{pref}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dietary Restrictions
              </label>
              <div className="grid grid-cols-2 gap-2">
                {dietaryRestrictionOptions.map((restriction) => (
                  <label key={restriction} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={profileData.dietaryRestrictions.includes(restriction)}
                      onChange={() => toggleArrayItem(
                        profileData.dietaryRestrictions,
                        restriction,
                        (restrictions) => setProfileData({ ...profileData, dietaryRestrictions: restrictions })
                      )}
                      className="mr-2"
                    />
                    <span className="text-sm">{restriction.replace('_', ' ')}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Available Equipment
              </label>
              <div className="grid grid-cols-2 gap-2">
                {equipmentOptions.map((equipment) => (
                  <label key={equipment} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={profileData.availableEquipment.includes(equipment)}
                      onChange={() => toggleArrayItem(
                        profileData.availableEquipment,
                        equipment,
                        (equipment) => setProfileData({ ...profileData, availableEquipment: equipment })
                      )}
                      className="mr-2"
                    />
                    <span className="text-sm">{equipment.replace('_', ' ')}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Update Profile
            </button>
          </form>
        </div>

        {/* Progress Tracking */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Track Today's Progress</h3>
            <form onSubmit={handleProgressSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={progressData.date}
                  onChange={(e) => setProgressData({ ...progressData, date: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Weight (lbs)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={progressData.weight}
                    onChange={(e) => setProgressData({ ...progressData, weight: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="150.5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Workouts Completed
                  </label>
                  <input
                    type="number"
                    value={progressData.workoutsCompleted}
                    onChange={(e) => setProgressData({ ...progressData, workoutsCompleted: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="1"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Calories Consumed
                </label>
                <input
                  type="number"
                  value={progressData.caloriesConsumed}
                  onChange={(e) => setProgressData({ ...progressData, caloriesConsumed: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="2000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Notes
                </label>
                <textarea
                  value={progressData.notes}
                  onChange={(e) => setProgressData({ ...progressData, notes: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="How did today go?"
                />
              </div>

              <button
                type="submit"
                className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                Track Progress
              </button>
            </form>
          </div>

          {/* Progress History */}
          {progressHistory && progressHistory.length > 0 && (
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Progress History</h3>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {progressHistory.map((entry) => (
                  <div key={entry._id} className="border-l-4 border-blue-500 pl-4 py-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-gray-900">{entry.date}</span>
                      {entry.weight && (
                        <span className="text-sm text-gray-600">{entry.weight} lbs</span>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      {entry.workoutsCompleted && (
                        <div>Workouts: {entry.workoutsCompleted}</div>
                      )}
                      {entry.caloriesConsumed && (
                        <div>Calories: {entry.caloriesConsumed}</div>
                      )}
                      {entry.notes && (
                        <div className="italic">"{entry.notes}"</div>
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
