import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function Navbar() {
  const { currentUser, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          className="shrink-0 text-lg font-bold text-blue-600 transition hover:text-blue-700 sm:text-2xl"
        >
          Social<span className="text-gray-800">App</span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-1 sm:gap-3">

          {/* Home */}
          <Link
            to="/"
            className="rounded-lg px-2 py-2 text-xs font-medium text-gray-700 transition hover:bg-blue-50 hover:text-blue-600 sm:px-3 sm:text-base"
          >
            Home
          </Link>

          {currentUser ? (
            <>
              {/* User Profile */}
              <Link
                to={`/profile/${currentUser.id}`}
                className="hidden items-center gap-2 rounded-lg px-2 py-1.5 transition hover:bg-gray-100 lg:flex"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                  {currentUser.name?.charAt(0).toUpperCase()}
                </div>

                <span className="text-sm font-medium text-gray-700">
                  {currentUser.name}
                </span>
              </Link>

              {/* Dashboard */}
              <Link
                to="/dashboard"
                className="rounded-lg px-2 py-2 text-xs font-medium text-gray-700 transition hover:bg-blue-50 hover:text-blue-600 sm:px-3 sm:text-base"
              >
                Dashboard
              </Link>

              {/* Logout */}
              <button
                onClick={logout}
                className="rounded-lg bg-red-500 px-2.5 py-2 text-xs font-medium text-white transition hover:bg-red-600 active:scale-95 sm:px-4 sm:text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              {/* Login */}
              <Link
                to="/login"
                className="rounded-lg px-2 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-100 sm:px-3 sm:text-base"
              >
                Login
              </Link>

              {/* Signup */}
              <Link
                to="/signup"
                className="rounded-lg bg-blue-600 px-2.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-95 sm:px-4 sm:text-sm"
              >
                Signup
              </Link>
            </>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;