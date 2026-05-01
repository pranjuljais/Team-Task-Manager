import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useContext } from "react";
import AppContext from "../context/AppContext";

const Home = () => {
  const navClass = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-lg ${
      isActive ? "bg-blue-500 text-white" : "hover:bg-gray-200"
    }`;
  const navigate = useNavigate();
  const { setToken } = useContext(AppContext);
  const role = localStorage.getItem("role");
  const isAdmin = role === "admin";
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    setToken("");

    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="w-64 bg-white shadow-lg p-5 flex flex-col">
        <h2 className="text-xl font-bold mb-8 text-blue-600">Task Manager</h2>

        <nav className="flex flex-col gap-3">
          <NavLink to="/" className={navClass}>
            🏠 Home
          </NavLink>

          {isAdmin ? (
            <>
              <NavLink to="/add-member" className={navClass}>
                ➕ Add Member
              </NavLink>

              <NavLink to="/add-project" className={navClass}>
                📁 Add Project
              </NavLink>

              <NavLink to="/members" className={navClass}>
                👥 Member List
              </NavLink>

              <NavLink to="/projects" className={navClass}>
                📊 Project List
              </NavLink>
            </>
          ) : (
            <NavLink
              to={`/member/${localStorage.getItem("userId")}`}
              className={navClass}
            >
              🧾 My Tasks
            </NavLink>
          )}
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
        >
          🚪 Logout
        </button>
      </div>

      <div className="flex-1 p-6">
        <div className="bg-white rounded-xl p-6 shadow min-h-[80vh]">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Home;
