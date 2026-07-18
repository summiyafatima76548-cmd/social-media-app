// Local Storage Keys
const USERS_KEY = "users";
const POSTS_KEY = "posts";
const COMMENTS_KEY = "comments";
const LIKES_KEY = "likes";
const CURRENT_USER_KEY = "currentUser";

// Generate Unique ID
export const generateId = (prefix) => {
  return `${prefix}_${Date.now()}_${Math.random()
    .toString(36)
    .substring(2, 8)}`;
};

// Storage Object
export const storage = {
  // Users
  getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  },

  setUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  // Posts
  getPosts() {
    return JSON.parse(localStorage.getItem(POSTS_KEY)) || [];
  },

  setPosts(posts) {
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  },

  // Comments
  getComments() {
    return JSON.parse(localStorage.getItem(COMMENTS_KEY)) || [];
  },

  setComments(comments) {
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));
  },

  // Likes
  getLikes() {
    return JSON.parse(localStorage.getItem(LIKES_KEY)) || [];
  },

  setLikes(likes) {
    localStorage.setItem(LIKES_KEY, JSON.stringify(likes));
  },

  // Current User
  getCurrentUser() {
    return JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
  },

  setCurrentUser(user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  },

  clearCurrentUser() {
    localStorage.removeItem(CURRENT_USER_KEY);
  },
};