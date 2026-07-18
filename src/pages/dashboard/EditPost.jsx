import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";
import { usePosts } from "../../hooks/usePosts";

function EditPost() {
  const { postId } = useParams();
  const navigate = useNavigate();

  const { currentUser } = useAuth();
  const { posts, updatePost } = usePosts();

  const post = posts.find(
    (item) =>
      item.id === postId &&
      item.authorId === currentUser.id
  );

  const [imagePreview, setImagePreview] = useState(
    post?.image || null
  );

  const [imageData, setImageData] = useState(
    post?.image || null
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      description: post?.description || "",
      isPublic: post?.isPublic
        ? "true"
        : "false",
    },
  });

  if (!post) {
    navigate("/dashboard/posts");
    return null;
  }

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setImagePreview(reader.result);
      setImageData(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    setImageData(null);
  };

  const savePost = (data, isDraft) => {
    updatePost(post.id, {
      description: data.description,
      image: imageData,
      isPublic: isDraft
        ? false
        : data.isPublic === "true",
      isDraft,
    });

    if (isDraft) {
      alert("Post saved as draft");
    } else {
      alert("Post updated successfully");
    }

    navigate("/dashboard/posts");
  };

  const onSaveDraft = (data) => {
    savePost(data, true);
  };

  const onPublish = (data) => {
    savePost(data, false);
  };

  return (
    <div className="mx-auto w-full max-w-3xl">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Edit Post
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Update your post details and visibility
        </p>
      </div>

      {/* Form Card */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">

        <form className="space-y-7">

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-800">
              Description
            </label>

            <textarea
              rows="6"
              className={`w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-blue-500 ${
                errors.description
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
              {...register("description", {
                required: "Description is required",
                minLength: {
                  value: 10,
                  message:
                    "Description must be at least 10 characters",
                },
              })}
            />

            {errors.description && (
              <p className="mt-2 text-sm text-red-500">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Image Upload */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-800">
              Change Image
            </label>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 px-5 py-8 text-center transition hover:border-blue-500 hover:bg-blue-50">

              <span className="mb-2 text-3xl">
                🖼️
              </span>

              <span className="text-sm font-medium text-gray-700">
                Click to choose a new image
              </span>

              <span className="mt-1 text-xs text-gray-500">
                PNG, JPG or JPEG
              </span>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </div>

          {/* Image Preview */}
          {imagePreview && (
            <div className="relative overflow-hidden rounded-xl border border-gray-200">

              <img
                src={imagePreview}
                alt="Post preview"
                className="max-h-96 w-full object-cover"
              />

              <button
                type="button"
                onClick={removeImage}
                className="absolute right-3 top-3 rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white shadow transition hover:bg-red-700"
              >
                ✕ Remove
              </button>
            </div>
          )}

          {/* Visibility */}
          <div>
            <p className="mb-3 text-sm font-semibold text-gray-800">
              Who can see this post?
            </p>

            <div className="grid gap-3 sm:grid-cols-2">

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-4 transition hover:border-blue-500 hover:bg-blue-50">

                <input
                  type="radio"
                  value="true"
                  {...register("isPublic")}
                  className="h-4 w-4 accent-blue-600"
                />

                <div>
                  <p className="font-medium text-gray-800">
                    🌐 Public
                  </p>

                  <p className="text-xs text-gray-500">
                    Everyone can see this post
                  </p>
                </div>
              </label>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-4 transition hover:border-orange-500 hover:bg-orange-50">

                <input
                  type="radio"
                  value="false"
                  {...register("isPublic")}
                  className="h-4 w-4 accent-orange-600"
                />

                <div>
                  <p className="font-medium text-gray-800">
                    🔒 Private
                  </p>

                  <p className="text-xs text-gray-500">
                    Only you can see this post
                  </p>
                </div>
              </label>

            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">

            <button
              type="button"
              onClick={handleSubmit(onSaveDraft)}
              className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              📝 Save as Draft
            </button>

            <button
              type="button"
              onClick={handleSubmit(onPublish)}
              className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
            >
              🚀 Update & Publish
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default EditPost;