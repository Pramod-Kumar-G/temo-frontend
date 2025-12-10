import { Outlet, Link, useLocation } from "react-router-dom";

export default function AppLayout() {
  const location = useLocation();

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white p-4 flex flex-col gap-4">
        <h1 className="text-xl font-bold mb-4">AI Onboarder</h1>

        <Link
          to="/"
          className={`p-2 rounded ${location.pathname === "/" ? "bg-gray-700" : "hover:bg-gray-800"}`}
        >
          Chat Assistant
        </Link>

        <Link
          to="/upload"
          className={`p-2 rounded ${location.pathname === "/upload" ? "bg-gray-700" : "hover:bg-gray-800"}`}
        >
          Knowledge Base
        </Link>

        <Link
          to="/workflow"
          className={`p-2 rounded ${location.pathname === "/workflow" ? "bg-gray-700" : "hover:bg-gray-800"}`}
        >
          Onboarding Plans
        </Link>

        <div className="flex-grow" />

        <div className="text-gray-400 text-sm">v1.0</div>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-gray-100 p-4 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
}
