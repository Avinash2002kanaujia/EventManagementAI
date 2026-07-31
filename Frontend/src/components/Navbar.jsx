import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


function Navbar() {
  const { isAuthenticated, role, logout } = useAuth();

  return (
    <header className="bg-slate-900 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-6">

        <Link
          to="/"
          className="text-2xl font-bold text-cyan-400"
        >
          EventHub
        </Link>

        <nav className="flex items-center gap-6">

          <Link to="/">Home</Link>

          <Link to="/events">Events</Link>

          {isAuthenticated ? (
            <>
              <Link to="/profile">Profile</Link>
              {role === "Admin" && <Link to="/admin/dashboard">Admin</Link>}
              <Link to="/my-tickets">
  My Tickets
</Link>

              <button
                onClick={logout}
                className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/dashboard">Dashboard</Link>

              <Link
                to="/register"
                className="bg-cyan-500 px-4 py-2 rounded-lg"
              >
                Register
              </Link>
            </>
          )}

        </nav>

      </div>
    </header>
  );
}

export default Navbar;
