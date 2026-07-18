import { useParams, useNavigate } from "react-router-dom";

import { usePosts } from "../hooks/usePosts";
import { storage } from "../utils/storage";

function PostDetailPage() {
  const { postId } = useParams();
  const navigate = useNavigate();

  const { posts } = usePosts();

  const post = posts.find(
    (item) => item.id === postId
  );

  // Post not found
  if (!post) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold">
          Post not found
        </h1>

        <button
          onClick={() => navigate("/")}
          className="mt-4 rounded bg-blue-600 px-4 py-2 text-white"
        >
          Back to Feed
        </button>
      </div>
    );
  }

  // Find author
  const users = storage.getUsers();

  const author = users.find(
    (user) => user.id === post.authorId
  );

  return (
    <div className="mx-auto max-w-2xl p-4">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-blue-600"
      >
        ← Back
      </button>

      {/* Post */}
      <div className="rounded border p-4 shadow">
        {/* Author */}
        <h2 className="mb-4 text-lg font-bold">
          {author?.name || "Unknown User"}
        </h2>

        {/* Image */}
        {post.image && (
          <img
            src={post.image}
            alt="Post"
            className="mb-4 max-h-96 w-full rounded object-cover"
          />
        )}

        {/* Description */}
        <p className="mb-4 text-lg">
          {post.description}
        </p>

        {/* Date */}
        <p className="text-sm text-gray-500">
          {new Date(
            post.createdAt
          ).toLocaleString()}
        </p>
      </div>
    </div>
  );
}

export default PostDetailPage;