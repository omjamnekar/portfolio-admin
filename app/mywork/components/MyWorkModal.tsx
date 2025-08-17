import { cachedMyWorkAPI } from "@/lib/api/myWorkApi";
import { MyWork } from "@/lib/types";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

type MyWorkModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  work : MyWork |  undefined;
  isEdit?: boolean;
};

export default function MyWorkModal({
  isOpen,
  onClose,
  onSave,
  work,
  isEdit = false,
}: MyWorkModalProps) {
  const [workMode, setWork] = useState<MyWork>({
    _id: "",
    title: "",
    type: "other",
    description: "",
    role: "",
    company: "",
    startDate: "",
    endDate: "",
    technologies: [],
    responsibilities: [],
    features: [],
    challenges: [],
    solutions: [],
    image: "",
    impact: {
      metrics: "",
      businessValue: "",
    },
    links: {
      liveDemo: "",
      githubRepo: "",
      appStore: "",
      playStore: "",
      caseStudy: "",
    },
    screenshots: [],
    isActive: true,
    displayOrder: 0,
    createdAt: "",
    updatedAt: "",
  });

  useEffect(() => {
    if (work && isEdit) {
      setWork(work);
    }
  }, [work, isEdit]);

  const handleChange = (field: keyof MyWork, value: any) => {
    setWork((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleLinkChange = (linkField: keyof MyWork["links"], value: string) => {
    setWork((prev) => ({
      ...prev,
      links: {
        ...prev.links,
        [linkField]: value,
      },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (isEdit && work) {
        await cachedMyWorkAPI.updateMyWork(work._id, workMode);
        toast.success("Work entry updated successfully");
      } else {
        await cachedMyWorkAPI.createMyWork(workMode);
        toast.success("Work entry created successfully");
      }
      onSave();
      onClose();
    } catch (error) {
      console.error("Error saving work entry:", error);
      toast.error("Failed to save work entry");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-dark-800 rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-dark-700">
          <h2 className="text-xl font-semibold text-white">
            {isEdit ? "Edit Work Entry" : "Add New Work Entry"}
          </h2>
          <button onClick={onClose} className="text-dark-400 hover:text-white">
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">Title</label>
            <input
              type="text"
              value={workMode.title}
              onChange={(e) => handleChange("title", e.target.value)}
              className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-md text-white"
              placeholder="Project title"
            />
          </div>

          {/* Role */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">Role</label>
            <input
              type="text"
              value={workMode.role}
              onChange={(e) => handleChange("role", e.target.value)}
              className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-md text-white"
              placeholder="Developer, Designer, etc."
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">Description</label>
            <textarea
              value={workMode.description}
              onChange={(e) => handleChange("description", e.target.value)}
              className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-md text-white"
              placeholder="Brief description of the work"
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">Image URL</label>
            <input
              type="url"
              value={workMode.image}
              onChange={(e) => handleChange("image", e.target.value)}
              className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-md text-white"
              placeholder="https://example.com/image.png"
            />
          </div>

          {/* Links */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">Live Demo Link</label>
            <input
              type="url"
              value={workMode.links.liveDemo}
              onChange={(e) => handleLinkChange("liveDemo", e.target.value)}
              className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-md text-white"
              placeholder="https://example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">GitHub Repo Link</label>
            <input
              type="url"
              value={workMode.links.githubRepo}
              onChange={(e) => handleLinkChange("githubRepo", e.target.value)}
              className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-md text-white"
              placeholder="https://github.com/..."
            />
          </div>

          {/* Highlights */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">Highlights</label>
            <input
              type="text"
              value={workMode.features.join(", ")}
              onChange={(e) =>
                handleChange("features", e.target.value.split(",").map((v) => v.trim()))
              }
              className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-md text-white"
              placeholder="Comma separated highlights"
            />
          </div>

          {/* Submit */}
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-dark-600 text-white rounded-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md"
            >
              {isEdit ? "Update" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
