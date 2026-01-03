import { useContext, useState } from "react";
import { PostsContext } from "../context/PostsContext";

function PostCard({ post }) {
  const { updatePost, deletePost } = useContext(PostsContext);
  const [isEdit, setIsEdit] = useState(false);
  const [title, setTitle] = useState(post.title);
  const [body, setBody] = useState(post.body);

  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      {isEdit ? (
        <>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea value={body} onChange={(e) => setBody(e.target.value)} />
          <button onClick={() => { updatePost(post.id, title, body); setIsEdit(false); }}>
            Save
          </button>
        </>
      ) : (
        <>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
          <button onClick={() => setIsEdit(true)}>Edit</button>
          <button onClick={() => deletePost(post.id)}>Delete</button>
        </>
      )}
    </div>
  );
}

export default PostCard;