import Post from "./Post";
import { useState, useEffect } from "react";

const Posts = ({ searchValue }) => {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetch("https://cloud.codesupply.co/endpoint/react/data.json")
            .then(res => res.json())
            .then(data => setPosts(data));
    }, []);

    const filteredPosts = posts.filter(post =>
        post.title.toLowerCase().includes(searchValue.toLowerCase()) ||
        post.text.toLowerCase().includes(searchValue.toLowerCase()) ||
        post.tags.toLowerCase().includes(searchValue.toLowerCase()) ||
        post.autor.toLowerCase().includes(searchValue.toLowerCase()) ||
        post.date.toLowerCase().includes(searchValue.toLowerCase()) ||
        post.views.toLowerCase().includes(searchValue.toLowerCase())
    );

    return (
        <div className="posts container">
            {filteredPosts.map((post, index) => (
                <Post key={index} post={post} />
            ))}
        </div>
    )
}

export default Posts;