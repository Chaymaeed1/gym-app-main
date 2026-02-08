import { useState, useRef } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { convexSiteUrl } from "@/main";

interface ImageUploadProps {
  onImageUploaded: (storageId: string) => void;
  currentImageUrl?: string | null;
  uploadType: "avatar" | "plan" | "meal" | "exercise";
  className?: string;
  children?: React.ReactNode;
}

export default function ImageUpload({
  onImageUploaded,
  currentImageUrl,
  uploadType,
  className = "",
  children
}: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageUrl, setImageUrl] = useState<string>("")
  const generateAvatarUploadUrl = useMutation(api.userProfiles.generateAvatarUploadUrl);
  const generatePlanImageUploadUrl = useMutation(api.fitnessPlans.generatePlanImageUploadUrl);
  const generateMealImageUploadUrl = useMutation(api.foodPlans.generateMealImageUploadUrl);
  const generateExerciseImageUploadUrl = useMutation(api.fitnessPlans.generateExerciseImageUploadUrl);

  const getUploadUrl = async () => {
    switch (uploadType) {
      case "avatar":
        return await generateAvatarUploadUrl();
      case "plan":
        return await generatePlanImageUploadUrl();
      case "meal":
        return await generateMealImageUploadUrl();
      case "exercise":
        return await generateExerciseImageUploadUrl();
      default:
        throw new Error("Invalid upload type");
    }
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error("Please select an image file");
      return;
    }

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5MB");
      return;
    }

    setIsUploading(true);

    try {
      // Get upload URL
      const uploadUrl = await getUploadUrl();

      // Upload file
      const result = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      });

      if (!result.ok) {
        throw new Error("Upload failed");
      }

      const { storageId } = await result.json();
      onImageUploaded(storageId);
      setImageUrl(`${convexSiteUrl}/getImage?storageId=${storageId}`)
      toast.success("Image uploaded successfully!");
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload image");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={className}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      <div
        onClick={handleClick}
        className="cursor-pointer group relative"
      >
        {children || (
          <div className={cn("w-full h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center hover:border-blue-500 transition-colors", imageUrl && `bg-[url('${imageUrl}')] bg-cover bg-no-repeat`)}>
            {currentImageUrl ? (
              <div className="relative w-full h-full">
                <img
                  src={currentImageUrl}
                  alt="Current image"
                  className="w-full h-full object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all rounded-lg flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    {isUploading ? "Uploading..." : "Change Image"}
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <div className="text-gray-400 text-4xl mb-2">📷</div>
                <p className="text-gray-500 text-sm">
                  {isUploading ? "Uploading..." : "Click to upload image"}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
