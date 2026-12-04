import { Link } from "react-router-dom";

const Blogs = ({ blogs }) => {
    return (
        <ul>
            {blogs.map((b) => (
                <li key={b.id}>
                    <Link to={`/blogs/${b.id}`}>{b.title}</Link>
                </li>
            ))}
        </ul>
    );
};

export default Blogs;
