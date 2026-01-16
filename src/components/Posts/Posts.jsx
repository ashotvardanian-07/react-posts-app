import Post from "./Post";
import { useState, useEffect } from "react";

const Posts = () => {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetch("https://cloud.codesupply.co/endpoint/react/data.json")
            .then(res => res.json())
            .then(data => setPosts(data));
    }, []);

    return (
        <div className="posts container">
            {posts.map(post => {
                return (
                    <Post key={post.id} post={post} />
                )
            })}
        </div>
    )
}

export default Posts;