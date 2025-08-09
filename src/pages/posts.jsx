import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Posts() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await response.json();
    console.log(data);
    
    setPosts(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);
  return (
    <div>
      <h1>Posts</h1>
      <hr />
      <ol>
        {posts.map((post) => {
          return <li>
            <Link to={`/posts/${post.id}`}>{post.title}</Link></li>;
        })}
      </ol>
    </div>
  );
}
