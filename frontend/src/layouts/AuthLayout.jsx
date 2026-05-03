function AuthLayout({ children }) {
  return (
    <div className="h-screen w-full bg-[#0f172a] flex">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 items-center justify-center px-16">
        <div className="max-w-lg">
          <h1 className="text-5xl font-bold text-white mb-6">
            Welcome Back 👋
          </h1>
          <p className="text-slate-400 text-lg">
            Continue your journey with AI-powered learning and smart insights.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>

    </div>
  );
}
export default AuthLayout;