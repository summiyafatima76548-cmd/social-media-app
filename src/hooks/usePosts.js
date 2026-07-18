import { useState } from "react";
import { storage, generateId } from "../utils/storage";

export const usePosts = () => {
  const [posts, setPosts] = useState(() => storage.getPosts());

  // Create Post
  const createPost = (postData) => {
    const newPost = {
      id: generateId("post"),
      authorId: postData.authorId,
      description: postData.description,
      image: postData.image || null,
      isPublic: postData.isPublic,
      isDraft: postData.isDraft,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updatedPosts = [newPost, ...posts];

    setPosts(updatedPosts);
    storage.setPosts(updatedPosts);

    return newPost;
  };

  // Update Post
  const updatePost = (postId, updatedData) => {
    const updatedPosts = posts.map((post) =>
      post.id === postId
        ? {
            ...post,
            ...updatedData,
            updatedAt: new Date().toISOString(),
          }
        : post
    );

    setPosts(updatedPosts);
    storage.setPosts(updatedPosts);
  };

  // Delete Post
  const deletePost = (postId) => {
    const updatedPosts = posts.filter(
      (post) => post.id !== postId
    );

    setPosts(updatedPosts);
    storage.setPosts(updatedPosts);
  };

  return {
    posts,
    createPost,
    updatePost,
    deletePost,
  };
};