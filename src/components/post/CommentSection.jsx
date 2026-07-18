import { useState } from "react";

import { useAuth } from "../../hooks/useAuth";
import { storage, generateId } from "../../utils/storage";

function CommentSection({ postId }) {
  const { currentUser } = useAuth();

  const [comments, setComments] = useState(() =>
    storage
      .getComments()
      .filter((comment) => comment.postId === postId)
  );

  const [text, setText] = useState("");

  const users = storage.getUsers();

  const addComment = () => {
    if (!currentUser) {
      alert("Please login to comment");
      return;
    }

    if (!text.trim()) {
      alert("Please write a comment");
      return;
    }

    const newComment = {
      id: generateId("comment"),
      postId,
      userId: currentUser.id,
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };

    const allComments = storage.getComments();

    const updatedComments = [
      ...allComments,
      newComment,
    ];

    storage.setComments(updatedComments);

    setComments([...comments, newComment]);
    setText("");
  };

  const deleteComment = (commentId) => {
    const updatedComments = storage
      .getComments()
      .filter(
        (comment) => comment.id !== commentId
      );

    storage.setComments(updatedComments);

    setComments(
      comments.filter(
        (comment) => comment.id !== commentId
      )
    );
  };

  return (
    <section className="mt-8 border-t border-gray-200 pt-6">

      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">
          Comments
        </h2>

        <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600">
          {comments.length}
        </span>
      </div>

      {/* Add Comment */}
      {currentUser ? (
        <div className="mb-6 flex gap-3">

          {/* Current User Avatar */}
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
            {currentUser.name
              ?.charAt(0)
              .toUpperCase()}
          </div>

          <div className="flex flex-1 gap-2">
            <input
              type="text"
              value={text}
              onChange={(event) =>
                setText(event.target.value)
              }
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  addComment();
                }
              }}
              placeholder="Write a comment..."
              className="min-w-0 flex-1 rounded-xl border border-gray-300 px-4 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <button
              onClick={addComment}
              className="rounded-xl bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
            >
              Post
            </button>
          </div>
        </div>
      ) : (
        <div className="mb-6 rounded-xl bg-gray-50 p-4 text-center">
          <p className="text-gray-600">
            Please login to write a comment.
          </p>
        </div>
      )}

      {/* Comments List */}
      {comments.length === 0 ? (
        <div className="rounded-xl bg-gray-50 p-6 text-center">
          <div className="mb-2 text-3xl">💬</div>

          <p className="font-medium text-gray-700">
            No comments yet
          </p>

          <p className="mt-1 text-sm text-gray-500">
            Be the first to share your thoughts!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => {
            const commentUser = users.find(
              (user) => user.id === comment.userId
            );

            return (
              <div
                key={comment.id}
                className="flex gap-3"
              >

                {/* Avatar */}
                {commentUser?.avatar ? (
                  <img
                    src={commentUser.avatar}
                    alt={commentUser.name}
                    className="h-10 w-10 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-700 font-bold text-white">
                    {commentUser?.name
                      ?.charAt(0)
                      .toUpperCase() || "U"}
                  </div>
                )}

                {/* Comment Content */}
                <div className="min-w-0 flex-1 rounded-2xl bg-gray-100 px-4 py-3">

                  <div className="flex items-start justify-between gap-3">

                    <div>
                      <p className="font-semibold text-gray-900">
                        {commentUser?.name ||
                          "Unknown User"}
                      </p>

                      <p className="text-xs text-gray-500">
                        {new Date(
                          comment.createdAt
                        ).toLocaleString()}
                      </p>
                    </div>

                    {comment.userId ===
                      currentUser?.id && (
                      <button
                        onClick={() =>
                          deleteComment(
                            comment.id
                          )
                        }
                        className="text-xs font-medium text-red-500 transition hover:text-red-700"
                      >
                        Delete
                      </button>
                    )}
                  </div>

                  <p className="mt-2 break-words text-gray-700">
                    {comment.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default CommentSection;