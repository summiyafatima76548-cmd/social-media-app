import { useForm } from "react-hook-form";

import { useAuth } from "../../hooks/useAuth";

function ProfileSettings() {
  const {
    currentUser,
    updateCurrentUser,
  } = useAuth();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: currentUser?.name || "",
      bio: currentUser?.bio || "",
      location: currentUser?.location || "",
    },
  });

  const bioValue = watch("bio", "");

  const onSubmit = (data) => {
    updateCurrentUser(data);

    alert("Profile updated successfully");
  };

  return (
    <div className="mx-auto w-full max-w-3xl">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Profile Settings
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your personal information
        </p>
      </div>

      {/* Profile Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">

        {/* User Preview */}
        <div className="mb-8 flex items-center gap-4 border-b border-gray-100 pb-6">

          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-600">
            {currentUser?.name?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              {currentUser?.name}
            </h2>

            <p className="text-sm text-gray-500">
              {currentUser?.email}
            </p>
          </div>

        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
        >

          {/* Name */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-800">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-blue-500 ${
                errors.name
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 2,
                  message:
                    "Name must be at least 2 characters",
                },
              })}
            />

            {errors.name && (
              <p className="mt-2 text-sm text-red-500">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Bio */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm font-semibold text-gray-800">
                Bio
              </label>

              <span className="text-xs text-gray-500">
                {bioValue.length}/150
              </span>
            </div>

            <textarea
              rows="5"
              maxLength="150"
              placeholder="Tell us about yourself..."
              className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
              {...register("bio")}
            />
          </div>

          {/* Location */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-800">
              Location
            </label>

            <input
              type="text"
              placeholder="e.g. Lahore, Pakistan"
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
              {...register("location")}
            />
          </div>

          {/* Save Button */}
          <div className="border-t border-gray-100 pt-6">

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-95 sm:w-auto"
            >
              💾 Save Changes
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default ProfileSettings;