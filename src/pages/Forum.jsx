import React, { useState } from "react";

export default function Forum() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");

  const handlePost = () => {
    if (newPost.trim() !== "") {
      setPosts([...posts, newPost]);
      setNewPost("");
    }
  };

  return (
    <div style={{ padding: "50px" }}>
      <h2>Farmer Forum 💬</h2>
      <div>
        <input
          type="text"
          placeholder="Ask a question or share advice"
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          style={{ width: "300px", marginRight: "10px" }}
        />
        <button onClick={handlePost}>Post</button>
      </div>

      <ul style={{ marginTop: "20px" }}>
        {posts.map((post, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {post}
          </li>
        ))}
      </ul>
    </div>
  );
}
