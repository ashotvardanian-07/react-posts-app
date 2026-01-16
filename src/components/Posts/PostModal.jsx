import { ReactComponent as CloseIcon } from "../../assets/icons/close.svg";
import PostDetails from "./PostDetails";

const PostModal = ({ post, onClose }) => {
    if (!post) return null;

    return (
        <div className="post_modal" onClick={onClose}>
            <div className="modal_content" onClick={(e) => e.stopPropagation()}>
                <button className="close_btn" onClick={onClose}><CloseIcon/></button>
                <div className="post_image_container">
                    <img src={post.img} srcSet={post.img_2x} alt="post image"/>
                </div>
                <PostDetails post={post}/>
            </div>
        </div>
    );
};

export default PostModal;