import { useParams, useNavigate, Link } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";
import { usePosts } from "../hooks/usePosts";
import { storage } from "../utils/storage";
import PostCard from "../components/post/PostCard";

function ProfilePage() {
  const { userId } = useParams();
  const navigate = useNavigate();

  const { currentUser } = useAuth();
  const { posts } = usePosts();

  const users = storage.getUsers();

  const user = users.find(
    (item) => item.id === userId
  );

  if (!user) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="text-center">
          <div className="mb-4 text-6xl">👤</div>

          <h1 className="text-2xl font-bold text-gray-900">
            User not found
          </h1>

          <button
            onClick={() => navigate("/")}
            className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
          >
            Back to Feed
          </button>
        </div>
      </div>
    );
  }

  const userPosts = posts
    .filter(
      (post) =>
        post.authorId === userId &&
        post.isPublic === true &&
        post.isDraft === false
    )
    .sort(
      (a, b) =>
        new Date(b.createdAt) -
        new Date(a.createdAt)
    );

  const isOwner = currentUser?.id === userId;

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Cover */}
      <div className="h-48 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 sm:h-64" />

      <div className="mx-auto max-w-4xl px-4">

        {/* Profile Header */}
        <div className="relative -mt-16 rounded-2xl bg-white p-5 shadow-sm sm:-mt-20 sm:p-8">

          <div className="flex flex-col items-center gap-5 sm:flex-row">

            {/* Avatar */}
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="h-28 w-28 rounded-full border-4 border-white object-cover shadow-md"
              />
            ) : (
              <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-4xl font-bold text-white shadow-md">
                {user.name
                  ?.charAt(0)
                  .toUpperCase()}
              </div>
            )}

            {/* User Info */}
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                {user.name}
              </h1>

              {user.bio && (
                <p className="mt-2 text-gray-600">
                  {user.bio}
                </p>
              )}

              <div className="mt-3 flex flex-wrap justify-center gap-4 text-sm text-gray-500 sm:justify-start">
                {user.location && (
                  <span>📍 {user.location}</span>
                )}

                <span>
                  📅 Joined{" "}
                  {new Date(
                    user.joinedAt
                  ).toLocaleDateString()}
                </span>
              </div>
            </div>

            {/* Edit Profile */}
            {isOwner && (
              <Link
                to="/dashboard/settings"
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Edit Profile
              </Link>
            )}
          </div>
        </div>

        {/* Posts Section */}
        <section className="py-8">

          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">
              {isOwner
                ? "Your Posts"
                : `${user.name}'s Posts`}
            </h2>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-600">
              {userPosts.length} Posts
            </span>
          </div>

          {userPosts.length === 0 ? (
            <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
              <div className="mb-3 text-5xl">📝</div>

              <h3 className="text-lg font-semibold text-gray-800">
                No public posts yet
              </h3>

              <p className="mt-1 text-gray-500">
                Posts shared publicly will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {userPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default ProfilePage;