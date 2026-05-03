import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Menu, X, Sparkles, Bell, Search, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ toggleSidebar, isSidebarOpen }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [openMenu, setOpenMenu] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate("/login");
    };

    return (
        <header className="sticky top-0 z-[1100] w-full bg-[#0f172a]/80 backdrop-blur-md border-b border-slate-800 px-4 md:px-8 py-3 flex justify-between items-center">

            {/* LEFT */}
            <div className="flex items-center gap-4">
                <button 
                    onClick={toggleSidebar}
                    className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-indigo-400 transition"
                >
                    {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
                </button>

                <div className="flex items-center gap-2 cursor-pointer">
                    <div className="p-1.5 bg-indigo-600/20 rounded-lg text-indigo-400">
                        <Sparkles size={18} />
                    </div>
                    <h2 className="text-lg font-bold hidden sm:block">
                        StudyMate
                    </h2>
                </div>
            </div>

            {/* CENTER (SEARCH) */}
            <div className="hidden md:flex flex-1 max-w-md mx-6">
                <div className="flex items-center w-full bg-slate-800 rounded-xl px-3 py-2 border border-slate-700 focus-within:ring-2 focus-within:ring-indigo-500">
                    <Search size={16} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search topics, history..."
                        className="bg-transparent outline-none text-sm px-2 w-full text-slate-200 placeholder:text-slate-500"
                    />
                </div>
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-4 relative">

                {/* AI Quick Button */}
                <button className="hidden md:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 px-3 py-2 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-600/20 transition">
                    <Sparkles size={16} />
                    Ask AI
                </button>

                {/* Notifications */}
                <button className="relative p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition">
                    <Bell size={20} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {/* Avatar */}
                <div className="relative">
                    <div
                        onClick={() => setOpenMenu(!openMenu)}
                        className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-full flex items-center justify-center font-bold cursor-pointer hover:scale-105 transition"
                    >
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>

                    {/* DROPDOWN */}
                    {openMenu && (
                        <div className="absolute right-0 mt-3 w-48 bg-slate-900 border border-slate-700 rounded-xl shadow-xl p-2 z-50">
                            <div className="px-3 py-2 border-b border-slate-700 mb-2">
                                <p className="text-sm font-semibold">{user?.name}</p>
                                <p className="text-xs text-slate-400">{user?.email}</p>
                            </div>

                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-red-500/10 text-red-400 rounded-lg"
                            >
                                <LogOut size={16} />
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;