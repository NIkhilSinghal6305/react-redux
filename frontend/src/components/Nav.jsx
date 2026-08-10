import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { asyncLogoutUser } from "../store/actions/userAction";

const Nav = () => {
  const user = useSelector((state) => state.userReducer.users);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-gray-900 border-b border-gray-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl font-bold text-white tracking-wide"
        >
          🛍️ Shop<span className="text-blue-500">Hub</span>
        </NavLink>

        {/* Navigation */}
        <div className="flex items-center gap-6 text-white font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition hover:text-blue-400 ${
                isActive ? "text-blue-500" : ""
              }`
            }
          >
            Home
          </NavLink>

          {user ? (
            <>
              <NavLink
                to="/user-profile"
                className={({ isActive }) =>
                  `transition hover:text-blue-400 ${
                    isActive ? "text-blue-500" : ""
                  }`
                }
              >
                Profile
              </NavLink>

              {user.isAdmin && (
                <NavLink
                  to="/admin/create-product"
                  className={({ isActive }) =>
                    `transition hover:text-blue-400 ${
                      isActive ? "text-blue-500" : ""
                    }`
                  }
                >
                  Create Product
                </NavLink>
              )}

              {!user.isAdmin && (
                <NavLink
                  to="/cart"
                  className={({ isActive }) =>
                    `transition hover:text-blue-400 ${
                      isActive ? "text-blue-500" : ""
                    }`
                  }
                >
                  🛒 Cart
                </NavLink>
              )}

              <span className="hidden md:block text-gray-400">
                Hi,{" "}
                <span className="text-white font-semibold">
                  {user.username}
                </span>
              </span>

              <button
                onClick={() => dispatch(asyncLogoutUser(navigate))}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-white transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `transition hover:text-blue-400 ${
                    isActive ? "text-blue-500" : ""
                  }`
                }
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition"
              >
                Register
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Nav;