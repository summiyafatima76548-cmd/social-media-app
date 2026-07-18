import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";
import { usePosts } from "../hooks/usePosts";
import { storage, generateId } from "../utils/storage";
import CommentSection from "../components/post/CommentSection";

function PostDetailPage() {
  const { postId } = useParams();
  const navigate = useNavigate();

  const { currentUser } = useAuth();
  const { posts } = usePosts();

  const post = posts.find((item) => item.id === postId);

  const [likes, setLikes] = useState(() =>
    storage.getLikes().filter((like) => like.postId === postId)
  );

  if (!post) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="text-center">
          <div className="mb-4 text-6xl">📭</div>

          <h1 className="text-2xl font-bold text-gray-800">
            Post not found
          </h1>

          <p className="mt-2 text-gray-500">
            This post may have been deleted or does not exist.
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Back to Feed
          </button>
        </div>
      </div>
    );
  }

  const users = storage.getUsers();

  const author = users.find(
    (user) => user.id === post.authorId
  );

  const isLiked = likes.some(
    (like) => like.userId === currentUser?.id
  );

  const handleLike = () => {
    if (!currentUser) {
      navigate("/login");
      return;
    }

    const allLikes = storage.getLikes();

    if (isLiked) {
      const updatedLikes = allLikes.filter(
        (like) =>
          !(
            like.postId === postId &&
            like.userId === currentUser.id
          )
      );

      storage.setLikes(updatedLikes);

      setLikes(
        updatedLikes.filter(
          (like) => like.postId === postId
        )
      );
    } else {
      const newLike = {
        id: generateId("like"),
        postId,
        userId: currentUser.id,
        createdAt: new Date().toISOString(),
      };

      const updatedLikes = [...allLikes, newLike];

      storage.setLikes(updatedLikes);

      setLikes(
        updatedLikes.filter(
          (like) => like.postId === postId
        )
      );
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-5 flex items-center gap-2 font-medium text-blue-600 transition hover:text-blue-800"
        >
          ← Back
        </button>

        {/* Post Card */}
        <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

          {/* Author Header */}
          <div className="flex items-center gap-3 border-b border-gray-100 p-5">

            {/* Avatar */}
            {author?.avatar ? (
              <img
                src={author.avatar}
                alt={author.name}
                className="h-12 w-12 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
                {author?.name?.charAt(0).toUpperCase() || "U"}
              </div>
            )}

            <div>
              <Link
                to={`/profile/${post.authorId}`}
                className="font-bold text-gray-900 hover:text-blue-600"
              >
                {author?.name || "Unknown User"}
              </Link>

              <p className="text-sm text-gray-500">
                {new Date(post.createdAt).toLocaleString()}
              </p>
            </div>
          </div>

          {/* Description */}
          <div className="p-5">
            <p className="whitespace-pre-wrap text-lg leading-8 text-gray-800">
              {post.description}
            </p>
          </div>

          {/* Image */}
          {post.image && (
            <img
              src={post.image}
              alt="Post"
              className="max-h-[600px] w-full object-cover"
            />
          )}

          {/* Actions */}
          <div className="border-t border-gray-100 p-5">

            <div className="flex items-center justify-between">

              <button
                onClick={handleLike}
                className={`rounded-xl px-5 py-2.5 font-semibold transition ${
                  isLiked
                    ? "bg-red-100 text-red-600 hover:bg-red-200"
                    : "bg-gray-100 text-gray-700 hover:bg-blue-100 hover:text-blue-600"
                }`}
              >
                {isLiked ? "❤️ Liked" : "👍 Like"}
              </button>

              <span className="text-sm font-medium text-gray-500">
                {likes.length}{" "}
                {likes.length === 1 ? "Like" : "Likes"}
              </span>
            </div>

            {/* Comments */}
            <CommentSection postId={postId} />

          </div>
        </article>
      </div>
    </main>
  );
}

export default PostDetailPage;