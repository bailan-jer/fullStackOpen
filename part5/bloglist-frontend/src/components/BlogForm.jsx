import { useState } from "react";
import { useNavigate } from "react-router-dom";

const BlogForm = ({ createBlog }) => {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [url, setUrl] = useState("");
    const navigate = useNavigate();

    const onCreate = async (event) => {
        event.preventDefault();
        setTitle("");
        setAuthor("");
        setUrl("");
        await createBlog({ title, author, url });
        navigate("/blogs");
    };

    return (
        <div>
            <h2>Create new</h2>

            <form onSubmit={onCreate}>
                <div>
                    <label>
                        title
                        <input
                            type="text"
                            value={title}
                            onChange={({ target }) => setTitle(target.value)}
                        />
                    </label>
                </div>

                <div>
                    <label>
                        author
                        <input
                            type="text"
                            value={author}
                            onChange={({ target }) => setAuthor(target.value)}
                        />
                    </label>
                </div>

                <div>
                    <label>
                        url
                        <input
                            type="url"
                            value={url}
                            onChange={({ target }) => setUrl(target.value)}
                        />
                    </label>
                </div>
                <button type="submit">create</button>
            </form>
        </div>
    );
};

export default BlogForm;
