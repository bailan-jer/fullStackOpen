import { useState, useEffect } from "react";
import Blogs from "./components/Blogs";
import Login from "./components/Login";
import blogService from "./services/blogs";
import Notification from "./components/Notification";
import Toggleable from "./components/Toggleable";
import BlogForm from "./components/BlogForm";
import lodash from "lodash";
import { Routes, Route, useNavigate, useMatch } from "react-router-dom";
import NavBar from "./components/NavBar";
import Header from "./components/Header";
import Blog from "./components/Blog";

const App = () => {
    const [blogs, setBlogs] = useState([]);
    const [user, setUser] = useState(null);
    const [notification, setNotification] = useState({
        message: null,
        error: true,
    });
    const navigate = useNavigate();
    const match = useMatch("/blogs/:id");
    const blog = match ? blogs.find((b) => b.id === match.params.id) : null;

    const getAllBlogs = () => {
        useEffect(() => {
            blogService
                .getAll()
                .then((blogs) =>
                    setBlogs(lodash.orderBy(blogs, ["likes"], ["asc"])),
                );
        }, []);
    };

    const checkLoggedIn = () => {
        useEffect(() => {
            const loggedUserJSON =
                window.localStorage.getItem("loggedBlogappUser");
            if (loggedUserJSON) {
                const user = JSON.parse(loggedUserJSON);
                setUser(user);
                blogService.setToken(user.token);
            }
        }, []);
    };

    const onLogout = () => {
        window.localStorage.removeItem("loggedBlogappUser");
        setUser(null);
        navigate("/blogs");
    };

    const notify = (aMessage) => {
        setNotification(aMessage);
        setTimeout(() => {
            setNotification({ message: null, error: true });
        }, 5000);
    };

    const createBlog = async (blog) => {
        try {
            const createdBlog = await blogService.create(blog);
            setBlogs(
                lodash.orderBy(blogs.concat(createdBlog), ["likes"], ["asc"]),
            );
            notify({
                message: `a new blog ${createdBlog.title} by ${createdBlog.author} added`,
                error: false,
            });
        } catch (error) {
            console.log(error.message);
            notify({
                message: "error when creating new blog",
                error: true,
            });
        }
    };

    const loggedIn = () => {
        return user !== null;
    };

    const incrementLike = async (blog) => {
        try {
            blog = await blogService.update(blog, blog.id);
            const orderBlogs = () =>
                lodash.orderBy(
                    blogs.map((b) => (b.id === blog.id ? blog : b)),
                    ["likes"],
                    ["desc"],
                );
            setBlogs(orderBlogs());
        } catch {
            notify({
                message: "Please login to like",
                error: true,
            });
        }
    };

    const deleteBlog = async (blog) => {
        if (window.confirm(`Remove blog ${blog.title} by ${blog.author}`)) {
            try {
                await blogService.del(blog.id);
                setBlogs(blogs.filter((b) => b.id !== blog.id));
                notify({
                    message: `Blog ${blog.title} by ${blog.author} has been deleted`,
                });
            } catch {
                console.log("error deleting");
            }
        }
    };

    const renderScreen = () => {
        return (
            <div>
                <Notification notification={notification} />
                <NavBar user={user} onLogout={onLogout} />

                <Routes>
                    <Route
                        path="/blogs"
                        element={
                            <div>
                                <Header title="Blogs" />
                                <Blogs blogs={blogs} />
                            </div>
                        }
                    />
                    <Route
                        path="/login"
                        element={<Login setUser={setUser} notify={notify} />}
                    />
                    <Route
                        path="/"
                        element={
                            <div>
                                <Header title="Blogs" />
                                <Blogs blogs={blogs} />
                            </div>
                        }
                    />
                    <Route
                        path="/blogs/:id"
                        element={
                            <Blog
                                deleteBlog={deleteBlog}
                                incrementLike={incrementLike}
                                user={user}
                                blog={blog}
                            />
                        }
                    />
                    <Route
                        path="/create"
                        element={<BlogForm createBlog={createBlog} />}
                    />
                </Routes>
            </div>
        );
    };

    getAllBlogs();
    checkLoggedIn();
    return renderScreen();
};

export default App;
