// Format date for display
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// Format date and time
export const formatDateTime = (date) => {
  return new Date(date).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

// Find user by ID
export const getUserById = (users, userId) => {
  return users.find((user) => user.id === userId);
};

// Find post by ID
export const getPostById = (posts, postId) => {
  return posts.find((post) => post.id === postId);
};