import PostDetails from "./PostDetails";

const Post = ({ post, onClick }) => {
    const {
        img = "",
        img_2x = ""
    } = post;

    return <div className="post_card" onClick={onClick}>
        <div className="post_image_container">
            <img src={img} srcSet={img_2x} alt="post image"/>
        </div>
        <PostDetails post={post}/>
    </div>
}

export default Post;