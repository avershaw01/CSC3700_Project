import { Link, useNavigate } from "react-router-dom";

function NavBar() {
    const navigate = useNavigate();
    const isLoggedIn = Boolean(localStorage.getItem("accessToken"));

    function handleLogout() {
        localStorage.removeItem("accessToken");
        navigate("/login", {replace:true});
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand" to="/">Aurora CS Scheduler</Link>
                <div className="navbar-nav">
                    <Link className="nav-link" to="/">Home</Link>
                    <Link className="nav-link" to="/about">About</Link>
                    <Link className="nav-link" to="/register">Register New User</Link>

                    {isLoggedIn ? (
                        <button className={"nav-link btn btn-link"} type={"button"} onClick={handleLogout}>Logout</button>
                    ) : (
                        <Link className={"nav-link"} to="/login">Login</Link>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default NavBar;