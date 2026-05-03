import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { UserPlus, Mail, Lock, User, Sparkles } from "lucide-react";

const Signup = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const { signup } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await signup(name, email, password);
        } catch (error) {
            alert("Signup failed");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full bg-[#1e293b] border border-slate-700 rounded-2xl p-8 shadow-xl">

            {/* Heading */}
            <div className="mb-8 text-center">
                <h1 className="text-2xl font-bold text-white flex items-center justify-center gap-2">
                    <UserPlus className="text-indigo-400" size={22} />
                    Create Account
                </h1>
                <p className="text-slate-400 text-sm mt-2">
                    Start your AI learning journey
                </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

                {/* Name */}
                <div>
                    <label className="text-sm text-slate-400 ml-1">Full Name</label>
                    <div className="relative mt-1">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-10 pr-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {/* Email */}
                <div>
                    <label className="text-sm text-slate-400 ml-1">Email</label>
                    <div className="relative mt-1">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input
                            type="email"
                            placeholder="name@example.com"
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-10 pr-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {/* Password */}
                <div>
                    <label className="text-sm text-slate-400 ml-1">Password</label>
                    <div className="relative mt-1">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input
                            type="password"
                            placeholder="Min. 6 characters"
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-10 pr-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={6}
                        />
                    </div>
                </div>

                {/* Button */}
                <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 ${
                        isLoading
                            ? "bg-slate-700 text-slate-400"
                            : "bg-indigo-600 hover:bg-indigo-500 text-white"
                    }`}
                >
                    {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                        <>
                            Get Started <Sparkles size={16} />
                        </>
                    )}
                </button>
            </form>

            {/* Footer */}
            <div className="mt-6 text-center text-sm text-slate-400">
                Already have an account?{" "}
                <Link to="/login" className="text-indigo-400 hover:text-indigo-300">
                    Login
                </Link>
            </div>
        </div>
    );
};

export default Signup;