import { usePosts } from "../hooks/usePosts";
import PostCard from "../components/post/PostCard";

function FeedPage() {
  const { posts } = usePosts();

  const publicPosts = posts
    .filter(
      (post) =>
        post.isPublic === true &&
        post.isDraft === false
    )
    .sort(
      (a, b) =>
        new Date(b.createdAt) -
        new Date(a.createdAt)
    );

  return (
    <main className="min-h-screen bg-gray-100 px-3 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-2xl">

        {/* Page Header */}
        <div className="mb-6 text-center sm:text-left">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            News Feed
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            See what people are sharing
          </p>
        </div>

        {/* Empty State */}
        {publicPosts.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white px-5 py-12 text-center shadow-sm">
            <div className="mb-4 text-5xl">📝</div>

            <h2 className="text-lg font-semibold text-gray-800">
              No posts yet
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Be the first to share something!
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {publicPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default FeedPage;