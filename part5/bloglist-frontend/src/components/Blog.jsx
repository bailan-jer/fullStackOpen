import { useNavigate } from "react-router-dom";

const Blog = ({ blog, deleteBlog, user, incrementLike }) => {
    const navigate = useNavigate();
    if (!blog) return null;
    const blogStyle = {
        paddingTop: 10,
        paddingLeft: 2,
        marginBottom: 5,
    };

    const onDelete = async () => {
        deleteBlog(blog);
        navigate("/blogs");
    };

    const onLikeClicked = async () => {
        await incrementLike({
            ...blog,
            likes: blog.likes + 1,
            user: blog.user.id,
        });
    };

    const deleteButtonStyle = {
        backgroundColor: "#757de8",
    };

    const detail = () => {
        if (!user) {
            return (
                <div>
                    <h2>{blog.author}: {blog.title}</h2>
                    {blog.url}
                    <br />
                    <span data-testid="no-likes">{blog.likes}</span>
                    <br />
                    Added by {blog.user.name}
                    <br />
                </div>
            );
        }
        return (
            <div>
                <h2>{blog.author}: {blog.title}</h2>
                {blog.url}
                <br />
                <span data-testid="no-likes">{blog.likes}</span>{" "}
                <button onClick={onLikeClicked}>Like</button>
                <br />
                Added by {blog.user.name}
                <br />
                {user.id === blog.user.id ? (
                    <button style={deleteButtonStyle} onClick={onDelete}>
                        delete
                    </button>
                ) : null}
            </div>
        );
    };

    return <div style={blogStyle}>{detail()}</div>;
};

export default Blog;
