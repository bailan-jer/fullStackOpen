const Blog = ({ blog, deleteBlog, user, incrementLike }) => {
    if (!blog) return null
    const blogStyle = {
        paddingTop: 10,
        paddingLeft: 2,
        marginBottom: 5,
    }

    const onDelete = async () => {
        deleteBlog(blog)
    }

    const onLikeClicked = async () => {
        await incrementLike({
            ...blog,
            likes: blog.likes + 1,
            user: blog.user.id,
        })
   }

    const deleteButtonStyle = {
        backgroundColor: "#757de8",
    }

    const detail = () => {
        if (!user) {
            return (
                <div>
                    {blog.url}
                    <br />
                    <span data-testid = "no-likes">{blog.likes}</span> <button onClick={onLikeClicked}>Like</button>
                    <br />
                    {blog.user.name}
                    <br />
                </div>
            )
        }
        return (
            <div>
                {blog.url}
                <br />
                <span data-testid = "no-likes">{blog.likes}</span> <button onClick={onLikeClicked}>Like</button>
                <br />
                {blog.user.name}
                <br />
                { user.id === blog.user.id ? <button style = {deleteButtonStyle} onClick = { onDelete }>delete</button> : null}
            </div>
        )
    }

    return (
        <div style={blogStyle}>
            {blog.title} {blog.author}
            {detail()}
        </div>
    )
}

export default Blog
