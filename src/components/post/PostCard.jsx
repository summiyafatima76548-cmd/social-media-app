import { useNavigate } from "react-router-dom";
import { storage } from "../../utils/storage";
import { formatDate } from "../../utils/helpers";

function PostCard({ post }) {
  const navigate = useNavigate();

  const users = storage.getUsers();

  const author = users.find(
    (user) => user.id === post.authorId
  );

  const comments = storage
    .getComments()
    .filter((comment) => comment.postId === post.id);

  const likes = storage
    .getLikes()
    .filter((like) => like.postId === post.id);

  const handleCardClick = () => {
    navigate(`/posts/${post.id}`);
  };

  const handleAuthorClick = (event) => {
    event.stopPropagation();

    navigate(`/profile/${post.authorId}`);
  };

  return (
    <article
      onClick={handleCardClick}
      className="cursor-pointer overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-200 hover:shadow-md"
    >
      {/* Author Header */}
      <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-4 sm:px-5">
        {/* Avatar */}
        <div
          onClick={handleAuthorClick}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white transition hover:bg-blue-700"
        >
          {author?.name?.charAt(0).toUpperCase() || "U"}
        </div>

        {/* Author Info */}
        <div
          onClick={handleAuthorClick}
          className="min-w-0 cursor-pointer"
        >
          <h3 className="truncate font-semibold text-gray-900 hover:text-blue-600">
            {author?.name || "Unknown User"}
          </h3>

          <p className="text-sm text-gray-500">
            {formatDate(post.createdAt)}
          </p>
        </div>
      </div>

      {/* Description */}
      <div className="px-4 py-4 sm:px-5">
        <p className="whitespace-pre-wrap break-words text-base leading-7 text-gray-800">
          {post.description}
        </p>
      </div>

      {/* Image */}
      {post.image && (
        <div className="w-full bg-gray-100">
          <img
            src={post.image}
            alt="Post"
            className="max-h-[500px] w-full object-cover"
          />
        </div>
      )}

      {/* Stats */}
      <div className="flex flex-wrap gap-4 border-t border-gray-100 px-4 py-3 text-sm text-gray-500 sm:px-5">
        <span className="transition hover:text-blue-600">
          👍 {likes.length} {likes.length === 1 ? "Like" : "Likes"}
        </span>

        <span className="transition hover:text-blue-600">
          💬 {comments.length}{" "}
          {comments.length === 1 ? "Comment" : "Comments"}
        </span>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 border-t border-gray-100">
        <button
          onClick={(event) => {
            event.stopPropagation();
            navigate(`/posts/${post.id}`);
          }}
          className="py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 hover:text-blue-600"
        >
          👍 Like
        </button>

        <button
          onClick={(event) => {
            event.stopPropagation();
            navigate(`/posts/${post.id}`);
          }}
          className="border-l border-gray-100 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 hover:text-blue-600"
        >
          💬 Comment
        </button>
      </div>
    </article>
  );
}

export default PostCard;