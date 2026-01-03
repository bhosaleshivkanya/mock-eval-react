import { createContext, useEffect, useState } from "react";

export const PostsContext = createContext();

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState([]);

  // fetch posts on page load
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.slice(0, 20)); // only first 20
      });
  }, []);

  // update post
  const updatePost = (id, newTitle, newBody) => {
    setPosts(
      posts.map((post) =>
        post.id === id ? { ...post, title: newTitle, body: newBody } : post
      )
    );
  };

  // delete post
  const deletePost = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  return (
    <PostsContext.Provider value={{ posts, updatePost, deletePost }}>
      {children}
    </PostsContext.Provider>
  );
}
