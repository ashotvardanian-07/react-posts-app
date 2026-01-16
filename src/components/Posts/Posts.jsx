import Post from "./Post";
import { useState, useEffect } from "react";
import PostModal from "./PostModal";

const Posts = ({ searchValue }) => {
    const [posts, setPosts] = useState([]);
    const [selectedPost, setSelectedPost] = useState(null);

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
                <Post
                    key={index}
                    post={post}
                    onClick={() => setSelectedPost(post)}
                />
            ))}
            <PostModal post={selectedPost} onClose={() => setSelectedPost(null)} />
        </div>
    )
}

export default Posts;