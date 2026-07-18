import { Link, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function DashboardLayout() {
  const { logout } = useAuth();
  const location = useLocation();

  const navLinkClass = (path) => {
    const isActive = location.pathname === path;

    return `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-blue-600 text-white shadow-sm"
        : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
    }`;
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Dashboard Header - Mobile */}
      <div className="border-b border-gray-200 bg-white px-4 py-4 shadow-sm lg:hidden">
        <h1 className="text-xl font-bold text-gray-900">
          Dashboard
        </h1>
      </div>

      <div className="mx-auto flex min-h-[calc(100vh-65px)] max-w-7xl">

        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-gray-200 bg-white p-5 lg:block">

        
  <div className="mb-8 w-full text-center">
  <h2 className="w-full text-2xl font-bold text-gray-900">
    Dashboard
  </h2>

  <p className="mt-1 w-full text-sm text-gray-500">
    Manage your SocialApp
  </p>
</div>
  
  
          <nav className="flex flex-col gap-2">

            <Link
              to="/dashboard/posts"
              className={navLinkClass("/dashboard/posts")}
            >
              <span>📋</span>
              My Posts
            </Link>

            <Link
              to="/dashboard/create"
              className={navLinkClass("/dashboard/create")}
            >
              <span>➕</span>
              Create Post
            </Link>

            <Link
              to="/dashboard/settings"
              className={navLinkClass("/dashboard/settings")}
            >
              <span>⚙️</span>
              Profile Settings
            </Link>

            <button
              onClick={logout}
              className="mt-6 flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
            >
              <span>🚪</span>
              Logout
            </button>

          </nav>
        </aside>

        {/* Mobile Navigation */}
        <div className="fixed bottom-0 left-0 z-40 w-full border-t border-gray-200 bg-white p-2 shadow-lg lg:hidden">
          <nav className="grid grid-cols-4 gap-1">

            <Link
              to="/dashboard/posts"
              className={`flex flex-col items-center gap-1 rounded-lg p-2 text-xs ${
                location.pathname === "/dashboard/posts"
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600"
              }`}
            >
              <span className="text-lg">📋</span>
              Posts
            </Link>

            <Link
              to="/dashboard/create"
              className={`flex flex-col items-center gap-1 rounded-lg p-2 text-xs ${
                location.pathname === "/dashboard/create"
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600"
              }`}
            >
              <span className="text-lg">➕</span>
              Create
            </Link>

            <Link
              to="/dashboard/settings"
              className={`flex flex-col items-center gap-1 rounded-lg p-2 text-xs ${
                location.pathname === "/dashboard/settings"
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600"
              }`}
            >
              <span className="text-lg">⚙️</span>
              Settings
            </Link>

            <button
              onClick={logout}
              className="flex flex-col items-center gap-1 rounded-lg p-2 text-xs text-red-600"
            >
              <span className="text-lg">🚪</span>
              Logout
            </button>

          </nav>
        </div>

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-4 pb-24 sm:p-6 lg:p-8 lg:pb-8">
          <Outlet />
        </main>

      </div>
    </div>
  );
}

export default DashboardLayout;