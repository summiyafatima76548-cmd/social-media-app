import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";
import { usePosts } from "../../hooks/usePosts";

function PostsDashboard() {
  const { currentUser } = useAuth();

  const {
    posts,
    updatePost,
    deletePost,
  } = usePosts();

  const navigate = useNavigate();

  const [showDelete, setShowDelete] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState(null);

  const myPosts = posts
    .filter(
      (post) =>
        post.authorId === currentUser.id
    )
    .sort(
      (a, b) =>
        new Date(b.createdAt) -
        new Date(a.createdAt)
    );

  const openDeleteModal = (postId) => {
    setSelectedPostId(postId);
    setShowDelete(true);
  };

  const confirmDelete = () => {
    deletePost(selectedPostId);

    setShowDelete(false);
    setSelectedPostId(null);
  };

  const toggleVisibility = (post) => {
    updatePost(post.id, {
      isPublic: !post.isPublic,
    });
  };

  const publishDraft = (post) => {
    updatePost(post.id, {
      isDraft: false,
      isPublic: true,
    });
  };

  return (
    <div className="mx-auto w-full max-w-5xl">

      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            My Posts
          </h1>

         <p className="mt-1 whitespace-nowrap text-xs text-gray-500">
  Manage your SocialApp
</p>
        </div>

        <button
          onClick={() =>
            navigate("/dashboard/create")
          }
          className="w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-95 sm:w-auto"
        >
          + Create New Post
        </button>
      </div>

      {/* Empty State */}
      {myPosts.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white px-6 py-12 text-center shadow-sm">
          <div className="mb-4 text-5xl">
            📝
          </div>

          <h2 className="text-lg font-semibold text-gray-800">
            No posts yet
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            You haven't created any posts yet.
          </p>

          <button
            onClick={() =>
              navigate("/dashboard/create")
            }
            className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Create your first post
          </button>
        </div>
      ) : (
        <div className="space-y-5">

          {myPosts.map((post) => (
            <article
              key={post.id}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
            >

              {/* Post Content */}
              <div className="p-5 sm:p-6">

                <p className="break-words text-base leading-7 text-gray-800">
                  {post.description}
                </p>

                {/* Image */}
                {post.image && (
                  <img
                    src={post.image}
                    alt="Post"
                    className="mt-4 max-h-80 w-full rounded-xl object-cover"
                  />
                )}

                {/* Status and Date */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">

                  {post.isDraft ? (
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                      📝 Draft
                    </span>
                  ) : post.isPublic ? (
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      🌐 Public
                    </span>
                  ) : (
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                      🔒 Private
                    </span>
                  )}

                  <span className="text-sm text-gray-500">
                    {new Date(
                      post.createdAt
                    ).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-2 border-t border-gray-100 bg-gray-50 px-5 py-4 sm:px-6">

                <button
                  onClick={() =>
                    navigate(
                      `/dashboard/edit/${post.id}`
                    )
                  }
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-blue-500 hover:text-blue-600"
                >
                  ✏️ Edit
                </button>

                <button
                  onClick={() =>
                    openDeleteModal(post.id)
                  }
                  className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                >
                  🗑️ Delete
                </button>

                {!post.isDraft && (
                  <button
                    onClick={() =>
                      toggleVisibility(post)
                    }
                    className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-blue-500 hover:text-blue-600"
                  >
                    {post.isPublic
                      ? "🔒 Make Private"
                      : "🌐 Make Public"}
                  </button>
                )}

                {post.isDraft && (
                  <button
                    onClick={() =>
                      publishDraft(post)
                    }
                    className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
                  >
                    🚀 Publish
                  </button>
                )}
              </div>
            </article>
          ))}

        </div>
      )}

      {/* Delete Modal */}
      {showDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-4 flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Delete Post?
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Are you sure you want to delete this post?
                  This action cannot be undone.
                </p>
              </div>

              <button
                onClick={() =>
                  setShowDelete(false)
                }
                className="text-xl text-gray-400 transition hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

              <button
                onClick={() =>
                  setShowDelete(false)
                }
                className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-700"
              >
                Delete Post
              </button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PostsDashboard;