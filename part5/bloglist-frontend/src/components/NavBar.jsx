import { Link } from "react-router-dom";

const NavBar = ({ user, onLogout }) => {
    const padding = {
        padding: 5,
    };
    if (!user) {
        return (
            <div>
                <Link to="/blogs" style={padding}>
                    blogs
                </Link>
                <Link to="/login" style={padding}>
                    login
                </Link>
            </div>
        );
    }
    return (
        <div>
            <Link to="/blogs" style={padding}>
                blogs
            </Link>
            <Link to="/create" style={padding}>
                new blog
            </Link>
            <button onClick={onLogout}>logout</button>
        </div>
    );
};

export default NavBar;
