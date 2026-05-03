import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LayoutDashboard, Info, LogOut, X, User, MessageSquare, HelpCircle } from "lucide-react";

const Sidebar = ({ isOpen, closeSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      closeSidebar();
      navigate("/login");
    } catch (error) {
      navigate("/login");
    }
  };

  const navItemClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium
     ${isActive 
        ? "bg-indigo-600/20 text-indigo-400 border border-indigo-500/30" 
        : "text-slate-300 hover:bg-slate-800 hover:text-white"
     }`;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={closeSidebar}
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-[260px] bg-[#0f172a]/95 backdrop-blur-xl border-r border-slate-800 z-50 
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <h2 className="text-xl font-bold bg-gradient-to-r from-white to-indigo-400 bg-clip-text text-transparent">
            StudyMate
          </h2>
          <button onClick={closeSidebar} className="text-slate-400 hover:text-white">
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2 p-4">
          <NavLink to="/" className={navItemClass} onClick={closeSidebar}>
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <NavLink to="/about" className={navItemClass} onClick={closeSidebar}>
            <Info size={18} />
            About
          </NavLink>

          <NavLink to="/faq" className={navItemClass} onClick={closeSidebar}>
            <HelpCircle size={18} />
            FAQ
          </NavLink>

          <NavLink to="/contact" className={navItemClass} onClick={closeSidebar}>
            <MessageSquare size={18} />
            Support
          </NavLink>
        </nav>

        {/* User Section */}
        <div className="absolute bottom-0 w-full p-4 border-t border-slate-800 bg-slate-900/40">
          
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white">
              {user?.name ? user.name.charAt(0).toUpperCase() : <User size={18} />}
            </div>

            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate">
                {user?.name || "Guest"}
              </p>
              <p className="text-xs text-slate-400 truncate">
                {user?.email || "No email"}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-red-500/90 hover:bg-red-500 transition-all py-2 rounded-xl text-sm font-semibold"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;