const PostDetails = ({ post }) => {
    const {
        tags = "",
        title = "",
        autor = "",
        date = "",
        views = 0,
        text = ""
    } = post;

    return (
        <div className="post_info">
            <p className="lifestyle">{tags}</p>
            <h2 className="post_title">{title}</h2>
            <div className="detailed_info">
                <p className="autor">{autor}</p>
                <span className="dot">•</span>
                <p className="date">{date}</p>
                <span className="dot">•</span>
                <p className="views">{views + " Views"}</p>
            </div>
            <p className="description">{text}</p>
        </div>
    )
}

export default PostDetails;